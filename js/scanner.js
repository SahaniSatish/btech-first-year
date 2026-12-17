// Camera & Photo Timetable OCR Scanner (Client-side using getUserMedia + Canvas + Tesseract.js)

const SCANNER_STATE = {
  stream: null,
  facingMode: 'environment',
  sourceCanvas: null,
  enhanceContrast: true,
  isScanning: false,
  parsedTimetable: null,
  rawText: '',
  tesseractLoaded: false
};

const DAY_PATTERNS = [
  { day: 'Mon', regex: /^(mon|monday|m0n|mon\.)$/i },
  { day: 'Tue', regex: /^(tue|tues|tuesday|tu3|tue\.)$/i },
  { day: 'Wed', regex: /^(wed|wednes|wednesday|wedn|wed\.)$/i },
  { day: 'Thu', regex: /^(thu|thur|thurs|thursday|thu\.)$/i },
  { day: 'Fri', regex: /^(fri|friday|fr1|fri\.)$/i },
  { day: 'Sat', regex: /^(sat|satur|saturday|5at|sat\.)$/i }
];

function openTimetableScanner() {
  const modal = document.getElementById('scannerModal');
  if (!modal) return;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  resetScannerUI();
  setScannerMode('camera');
}

function closeTimetableScanner() {
  stopCameraStream();
  const modal = document.getElementById('scannerModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function resetScannerUI() {
  SCANNER_STATE.parsedTimetable = null;
  SCANNER_STATE.rawText = '';
  SCANNER_STATE.isScanning = false;

  const previewSection = document.getElementById('scannerPreviewSection');
  const reviewSection = document.getElementById('scannerReviewSection');
  const progressWrap = document.getElementById('scannerProgressWrap');
  const captureStage = document.getElementById('scannerCaptureStage');

  if (previewSection) previewSection.classList.add('hidden');
  if (reviewSection) reviewSection.classList.add('hidden');
  if (progressWrap) progressWrap.classList.add('hidden');
  if (captureStage) captureStage.classList.remove('hidden');
}

function setScannerMode(mode) {
  const cameraPanel = document.getElementById('scannerCameraPanel');
  const uploadPanel = document.getElementById('scannerUploadPanel');
  const camTab = document.getElementById('scannerTabCamera');
  const upTab = document.getElementById('scannerTabUpload');

  if (mode === 'camera') {
    if (cameraPanel) cameraPanel.classList.remove('hidden');
    if (uploadPanel) uploadPanel.classList.add('hidden');
    if (camTab) camTab.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-blue-600 text-white transition';
    if (upTab) upTab.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition';
    startCameraStream();
  } else {
    stopCameraStream();
    if (cameraPanel) cameraPanel.classList.add('hidden');
    if (uploadPanel) uploadPanel.classList.remove('hidden');
    if (upTab) upTab.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-blue-600 text-white transition';
    if (camTab) camTab.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition';
  }
}

async function startCameraStream() {
  const video = document.getElementById('scannerVideo');
  const statusEl = document.getElementById('scannerCameraStatus');
  const captureBtn = document.getElementById('scannerCaptureBtn');

  stopCameraStream();

  if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.innerHTML = 'Live camera requires <strong>HTTPS</strong>. Use <strong>Take Photo / Upload Image</strong> instead!';
    }
    if (captureBtn) captureBtn.disabled = true;
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.innerText = 'Live camera is not supported in this browser. Switch to Upload / Take Photo.';
    }
    if (captureBtn) captureBtn.disabled = true;
    return;
  }

  try {
    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.innerText = 'Starting camera...';
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: SCANNER_STATE.facingMode },
        width: { ideal: 1920 },
        height: { ideal: 1080 }
      },
      audio: false
    });

    SCANNER_STATE.stream = stream;
    if (video) {
      video.srcObject = stream;
      await video.play();
    }
    if (statusEl) statusEl.classList.add('hidden');
    if (captureBtn) captureBtn.disabled = false;
  } catch (err) {
    console.warn('Camera access error:', err);
    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.innerHTML = 'Camera permission denied or no camera found. Use <strong>Upload / Take Photo</strong> tab to scan from your camera roll or phone camera.';
    }
    if (captureBtn) captureBtn.disabled = true;
  }
}

function stopCameraStream() {
  if (SCANNER_STATE.stream) {
    SCANNER_STATE.stream.getTracks().forEach(track => track.stop());
    SCANNER_STATE.stream = null;
  }
  const video = document.getElementById('scannerVideo');
  if (video) video.srcObject = null;
}

function switchScannerCamera() {
  SCANNER_STATE.facingMode = SCANNER_STATE.facingMode === 'environment' ? 'user' : 'environment';
  startCameraStream();
}

function captureFromCamera() {
  const video = document.getElementById('scannerVideo');
  if (!video || !video.videoWidth || !video.videoHeight) {
    showToast('Camera is still initializing. Please wait a second.', 'info');
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  SCANNER_STATE.sourceCanvas = canvas;
  stopCameraStream();
  showCapturedPreview();
}

function handleTimetableFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Please select an image file (JPG, PNG, WEBP).', 'warning');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 2000;
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      SCANNER_STATE.sourceCanvas = canvas;
      stopCameraStream();
      showCapturedPreview();
    };
    img.onerror = () => {
      showToast('Could not read that image file.', 'warning');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function showCapturedPreview() {
  const captureStage = document.getElementById('scannerCaptureStage');
  const previewSection = document.getElementById('scannerPreviewSection');
  const reviewSection = document.getElementById('scannerReviewSection');

  if (captureStage) captureStage.classList.add('hidden');
  if (reviewSection) reviewSection.classList.add('hidden');
  if (previewSection) previewSection.classList.remove('hidden');

  drawPreviewCanvas();
}

function retakeScannerPhoto() {
  resetScannerUI();
  setScannerMode('camera');
}

function rotateScannerImage(degrees) {
  if (!SCANNER_STATE.sourceCanvas) return;
  const src = SCANNER_STATE.sourceCanvas;
  const rotated = document.createElement('canvas');
  const swap = Math.abs(degrees) % 180 === 90;
  rotated.width = swap ? src.height : src.width;
  rotated.height = swap ? src.width : src.height;

  const ctx = rotated.getContext('2d');
  ctx.translate(rotated.width / 2, rotated.height / 2);
  ctx.rotate((degrees * Math.PI) / 180);
  ctx.drawImage(src, -src.width / 2, -src.height / 2);

  SCANNER_STATE.sourceCanvas = rotated;
  drawPreviewCanvas();
}

function toggleScannerEnhance(checked) {
  SCANNER_STATE.enhanceContrast = Boolean(checked);
  drawPreviewCanvas();
}

function getProcessedCanvas() {
  const src = SCANNER_STATE.sourceCanvas;
  if (!src) return null;

  const out = document.createElement('canvas');
  out.width = src.width;
  out.height = src.height;
  const ctx = out.getContext('2d');
  ctx.drawImage(src, 0, 0);

  if (!SCANNER_STATE.enhanceContrast) {
    return out;
  }

  // Convert to high-contrast grayscale document image for cleaner OCR
  const imgData = ctx.getImageData(0, 0, out.width, out.height);
  const data = imgData.data;
  const contrastFactor = 1.45;

  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    let adjusted = ((lum - 128) * contrastFactor) + 128;
    adjusted = Math.max(0, Math.min(255, adjusted));
    data[i] = adjusted;
    data[i + 1] = adjusted;
    data[i + 2] = adjusted;
  }
  ctx.putImageData(imgData, 0, 0);
  return out;
}

function drawPreviewCanvas() {
  const displayCanvas = document.getElementById('scannerPreviewCanvas');
  const processed = getProcessedCanvas();
  if (!displayCanvas || !processed) return;

  displayCanvas.width = processed.width;
  displayCanvas.height = processed.height;
  const ctx = displayCanvas.getContext('2d');
  ctx.drawImage(processed, 0, 0);
}

function loadTesseractScript() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = './vendor/tesseract/tesseract.min.js';
    script.async = true;
    script.onload = () => {
      if (window.Tesseract) {
        SCANNER_STATE.tesseractLoaded = true;
        resolve(window.Tesseract);
      } else {
        reject(new Error('OCR engine failed to initialize'));
      }
    };
    script.onerror = () => reject(new Error('Could not load local OCR engine files.'));
    document.head.appendChild(script);
  });
}

async function runTimetableOCR() {
  if (SCANNER_STATE.isScanning || !SCANNER_STATE.sourceCanvas) return;

  SCANNER_STATE.isScanning = true;
  const progressWrap = document.getElementById('scannerProgressWrap');
  const progressBar = document.getElementById('scannerProgressBar');
  const progressText = document.getElementById('scannerProgressText');
  const scanBtn = document.getElementById('scannerRunBtn');

  if (progressWrap) progressWrap.classList.remove('hidden');
  if (scanBtn) scanBtn.disabled = true;
  if (progressBar) progressBar.style.width = '10%';
  if (progressText) progressText.innerText = 'Loading local OCR engine...';

  let worker = null;
  try {
    const Tesseract = await loadTesseractScript();
    const processedCanvas = getProcessedCanvas();

    worker = await Tesseract.createWorker('eng', 1, {
      workerPath: './vendor/tesseract/worker.min.js',
      corePath: './vendor/tesseract/core',
      langPath: './vendor/tesseract/lang',
      workerBlobURL: false,
      logger: (m) => {
        if (!m) return;
        const pct = m.progress ? Math.round(m.progress * 100) : 0;
        if (progressBar) progressBar.style.width = `${Math.max(12, pct)}%`;
        if (progressText) {
          const label = m.status === 'recognizing text'
            ? `Scanning timetable text... ${pct}%`
            : `Preparing OCR (${m.status || 'working'})...`;
          progressText.innerText = label;
        }
      }
    });

    const result = await worker.recognize(processedCanvas);

    SCANNER_STATE.rawText = (result && result.data && result.data.text) || '';
    const parsed = parseTimetableOCR(result && result.data ? result.data : {});
    SCANNER_STATE.parsedTimetable = parsed;
    renderScannedReview();
  } catch (err) {
    console.error('OCR scan error:', err);
    showToast(err.message || 'Scan failed. Try a brighter, clearer photo.', 'warning');
  } finally {
    if (worker) {
      try { await worker.terminate(); } catch (_) {}
    }
    SCANNER_STATE.isScanning = false;
    if (scanBtn) scanBtn.disabled = false;
    if (progressWrap) progressWrap.classList.add('hidden');
  }
}

function matchDayToken(token) {
  const clean = String(token || '').trim().replace(/[^a-zA-Z0-9.]/g, '');
  if (!clean) return null;
  for (const entry of DAY_PATTERNS) {
    if (entry.regex.test(clean)) return entry.day;
  }
  return null;
}

function cleanScannedCell(raw) {
  let text = String(raw || '')
    .replace(/[|_~`^*•■□▪▫]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text || text.length <= 1) return { subject: '', room: '' };
  if (/^(lunch|break|recess)$/i.test(text)) return { subject: '', room: '' };

  let room = '';
  const roomMatch = text.match(/\b(?:room\s*-?\s*\d{2,4}|cse\s*lab\s*-?\s*\d|drawing\s*hall|physics\s*lab|workshop|lab\s*-?\s*\d)\b/i)
    || text.match(/(?:\s+|-\s*)(\d{3})\s*$/);
  if (roomMatch) {
    room = (roomMatch[1] || roomMatch[0]).trim();
    text = text.replace(roomMatch[0], '').trim();
  }

  // Normalize common noisy OCR abbreviations without breaking custom subjects
  const normalizedUpper = text.toUpperCase().replace(/\s+/g, ' ').trim();
  if (/^LA\s*&?\s*C$/.test(normalizedUpper) || normalizedUpper === 'LAC') text = 'LA & C';
  else if (/^AI\s*T[O0]{2}LS?(\s*LAB)?$/.test(normalizedUpper)) text = normalizedUpper.includes('LAB') ? 'AI TOOL LAB' : 'AI TOOLS';
  else if (/^PYTH[O0]N(\s*LAB)?$/.test(normalizedUpper)) text = normalizedUpper.includes('LAB') ? 'PYTHON LAB' : 'PYTHON';
  else if (/^EP\s*LAB$/.test(normalizedUpper)) text = 'EP LAB';
  else if (/^EW\s*LAB$/.test(normalizedUpper)) text = 'EW LAB';

  return { subject: text.slice(0, 60), room: room.slice(0, 30) };
}

function parseTimetableOCR(data) {
  const periods = DEFAULT_PERIOD_SLOTS.map(p => ({ ...p }));
  const schedule = {};
  TIMETABLE_DAYS.forEach(d => {
    schedule[d] = periods.map(() => ({ subject: '', room: '' }));
  });

  const words = Array.isArray(data.words) ? data.words : [];
  let filledCount = 0;

  // Strategy A: 2D bounding-box clustering around detected Day rows
  const dayAnchors = {};
  words.forEach(w => {
    if (!w || !w.bbox) return;
    const matchedDay = matchDayToken(w.text);
    if (matchedDay && !dayAnchors[matchedDay]) {
      dayAnchors[matchedDay] = {
        day: matchedDay,
        x0: w.bbox.x0,
        x1: w.bbox.x1,
        yCenter: (w.bbox.y0 + w.bbox.y1) / 2,
        height: Math.max(12, w.bbox.y1 - w.bbox.y0)
      };
    }
  });

  const anchorList = Object.values(dayAnchors).sort((a, b) => a.yCenter - b.yCenter);

  if (anchorList.length >= 2) {
    // Compute vertical tolerance between consecutive day rows
    const diffs = [];
    for (let i = 1; i < anchorList.length; i++) {
      diffs.push(anchorList[i].yCenter - anchorList[i - 1].yCenter);
    }
    const medianDiff = diffs.sort((a, b) => a - b)[Math.floor(diffs.length / 2)] || 40;
    const yTol = Math.max(14, medianDiff * 0.45);

    const tableLeft = Math.max(...anchorList.map(a => a.x1)) + 4;
    const rowWordsAll = words.filter(w => {
      if (!w || !w.bbox || !w.text || !w.text.trim()) return false;
      const wc = (w.bbox.y0 + w.bbox.y1) / 2;
      return w.bbox.x0 >= tableLeft && anchorList.some(a => Math.abs(wc - a.yCenter) <= yTol);
    });

    const maxWordX = rowWordsAll.length
      ? Math.max(...rowWordsAll.map(w => w.bbox.x1))
      : tableLeft + 600;
    const tableWidth = Math.max(120, maxWordX - tableLeft);

    // Detect Lunch column X-center if present
    const lunchWords = words.filter(w => w && w.bbox && /^(lunch|break|recess)$/i.test(String(w.text || '').trim()) && w.bbox.x0 >= tableLeft);
    let lunchRange = null;
    if (lunchWords.length > 0) {
      const lx0 = Math.min(...lunchWords.map(w => w.bbox.x0)) - 10;
      const lx1 = Math.max(...lunchWords.map(w => w.bbox.x1)) + 10;
      lunchRange = { x0: lx0, x1: lx1 };
    }

    // Build 6 X-columns skipping lunchRange if detected
    const cols = [];
    if (lunchRange && lunchRange.x0 > tableLeft && lunchRange.x1 < maxWordX) {
      const leftWidth = lunchRange.x0 - tableLeft;
      const rightWidth = maxWordX - lunchRange.x1;
      const totalActive = leftWidth + rightWidth;
      const leftCols = Math.max(1, Math.min(5, Math.round((leftWidth / totalActive) * 6)));
      const rightCols = 6 - leftCols;
      for (let i = 0; i < leftCols; i++) {
        cols.push({
          x0: tableLeft + (i * leftWidth) / leftCols,
          x1: tableLeft + ((i + 1) * leftWidth) / leftCols
        });
      }
      for (let j = 0; j < rightCols; j++) {
        cols.push({
          x0: lunchRange.x1 + (j * rightWidth) / rightCols,
          x1: lunchRange.x1 + ((j + 1) * rightWidth) / rightCols
        });
      }
    } else {
      for (let i = 0; i < 6; i++) {
        cols.push({
          x0: tableLeft + (i * tableWidth) / 6,
          x1: tableLeft + ((i + 1) * tableWidth) / 6
        });
      }
    }

    anchorList.forEach(anchor => {
      const cells = Array.from({ length: 6 }, () => []);
      const wordsInRow = words
        .filter(w => {
          if (!w || !w.bbox) return false;
          const yc = (w.bbox.y0 + w.bbox.y1) / 2;
          return w.bbox.x0 >= tableLeft && Math.abs(yc - anchor.yCenter) <= yTol;
        })
        .sort((a, b) => a.bbox.x0 - b.bbox.x0);

      wordsInRow.forEach(w => {
        const xc = (w.bbox.x0 + w.bbox.x1) / 2;
        if (lunchRange && xc >= lunchRange.x0 && xc <= lunchRange.x1) return;
        let colIdx = cols.findIndex(c => xc >= c.x0 && xc <= c.x1);
        if (colIdx === -1) {
          // Closest column
          let bestDist = Infinity;
          cols.forEach((c, idx) => {
            const mid = (c.x0 + c.x1) / 2;
            const dist = Math.abs(xc - mid);
            if (dist < bestDist) {
              bestDist = dist;
              colIdx = idx;
            }
          });
        }
        if (colIdx >= 0 && colIdx < 6) {
          cells[colIdx].push(w);
        }
      });

      cells.forEach((cellWords, idx) => {
        cellWords.sort((a, b) => {
          const ay = (a.bbox.y0 + a.bbox.y1) / 2;
          const by = (b.bbox.y0 + b.bbox.y1) / 2;
          const lineThreshold = Math.max(8, Math.min(a.bbox.y1 - a.bbox.y0, b.bbox.y1 - b.bbox.y0) * 0.6);
          if (Math.abs(ay - by) > lineThreshold) return ay - by;
          return a.bbox.x0 - b.bbox.x0;
        });
        const cleaned = cleanScannedCell(cellWords.map(w => w.text).join(' '));
        schedule[anchor.day][idx] = cleaned;
        if (cleaned.subject) filledCount++;
      });
    });
  }

  // Strategy B: Line-based fallback when grid geometry found fewer than 3 cells
  if (filledCount < 3 && data.text) {
    const lines = String(data.text).split(/\r?\n/);
    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) return;
      const firstSpace = trimmed.search(/\s/);
      const firstWord = firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace);
      const day = matchDayToken(firstWord);
      if (!day) return;

      const rest = firstSpace === -1 ? '' : trimmed.slice(firstSpace + 1).trim();
      const parts = rest
        .split(/\s*[|,;]\s*|\s{2,}/)
        .map(p => p.trim())
        .filter(p => p && !/^(lunch|break|recess)$/i.test(p));

      parts.slice(0, 6).forEach((part, idx) => {
        const cleaned = cleanScannedCell(part);
        if (cleaned.subject) {
          schedule[day][idx] = cleaned;
          filledCount++;
        }
      });
    });
  }

  return { periods, schedule, filledCount };
}

function renderScannedReview() {
  const reviewSection = document.getElementById('scannerReviewSection');
  const gridEl = document.getElementById('scannerReviewGrid');
  const summaryEl = document.getElementById('scannerReviewSummary');
  const rawEl = document.getElementById('scannerRawText');

  if (!reviewSection || !gridEl || !SCANNER_STATE.parsedTimetable) return;

  const { periods, schedule, filledCount } = SCANNER_STATE.parsedTimetable;
  reviewSection.classList.remove('hidden');

  if (summaryEl) {
    summaryEl.innerText = filledCount > 0
      ? `Detected ${filledCount} class slots! Review or fix any text below, then apply.`
      : 'Could not auto-detect grid columns clearly. You can fill in slots below or retake a brighter, straight-on photo.';
  }

  if (rawEl) {
    rawEl.innerText = SCANNER_STATE.rawText.trim() || '(No raw text extracted)';
  }

  gridEl.innerHTML = `
    <table class="w-full text-left text-xs">
      <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
        <tr>
          <th class="py-2 px-2.5 border-r border-slate-200 dark:border-slate-700">Day</th>
          ${periods.map(p => `<th class="py-2 px-2 border-r border-slate-200 dark:border-slate-700 min-w-[110px]">${escapeHtml(p.label)}</th>`).join('')}
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
        ${TIMETABLE_DAYS.map(day => `
          <tr>
            <td class="py-2 px-2.5 font-extrabold text-blue-600 dark:text-blue-400 border-r border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40">${day}</td>
            ${periods.map((_, pIdx) => {
              const cell = (schedule[day] && schedule[day][pIdx]) || { subject: '', room: '' };
              return `
                <td class="p-1.5 border-r border-slate-200 dark:border-slate-700 space-y-1">
                  <input type="text" data-scan-day="${day}" data-scan-p="${pIdx}" data-scan-field="subject" value="${escapeHtml(cell.subject)}" placeholder="Subject"
                    class="w-full text-[11px] bg-white dark:bg-slate-900 border ${cell.subject ? 'border-emerald-300 dark:border-emerald-700' : 'border-slate-200 dark:border-slate-700'} rounded px-1.5 py-1 text-slate-800 dark:text-slate-100">
                  <input type="text" data-scan-day="${day}" data-scan-p="${pIdx}" data-scan-field="room" value="${escapeHtml(cell.room)}" placeholder="Room"
                    class="w-full text-[10px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-slate-600 dark:text-slate-300">
                </td>
              `;
            }).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function applyScannedTimetable() {
  const gridEl = document.getElementById('scannerReviewGrid');
  if (!gridEl || !SCANNER_STATE.parsedTimetable) return;

  const periods = SCANNER_STATE.parsedTimetable.periods.map(p => ({ ...p }));
  const schedule = {};
  let hasAny = false;

  TIMETABLE_DAYS.forEach(day => {
    schedule[day] = periods.map((_, pIdx) => {
      const subjEl = gridEl.querySelector(`[data-scan-day="${day}"][data-scan-p="${pIdx}"][data-scan-field="subject"]`);
      const roomEl = gridEl.querySelector(`[data-scan-day="${day}"][data-scan-p="${pIdx}"][data-scan-field="room"]`);
      const subject = subjEl ? subjEl.value.trim().slice(0, 60) : '';
      const room = roomEl ? roomEl.value.trim().slice(0, 30) : '';
      if (subject) hasAny = true;
      return { subject, room };
    });
  });

  if (!hasAny) {
    showToast('Enter or scan at least one subject before applying.', 'warning');
    return;
  }

  STATE.userTimetable = { periods, schedule };
  STATE.isEditingTimetable = false;
  localStorage.setItem('gates_user_timetable', JSON.stringify(STATE.userTimetable));

  closeTimetableScanner();
  switchTab('timetable');
  updateDashboardStats();
  showToast('Scanned timetable saved!', 'success');
}
