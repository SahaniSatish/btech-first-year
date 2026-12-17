const BTECH_DATA = {
  collegeInfo: {
    name: "Gates Institute of Technology",
    status: "UGC Autonomous Institution • Affiliated to JNTUA • NAAC 'A' Grade • NBA Accredited",
    department: "Department of Humanities and Basic Sciences (H & BS)",
    academicYear: "2026 - 2027",
    semester: "I B.Tech I Semester",
    branch: "CAI - C (Computer Science & Artificial Intelligence)",
    room: "Class Room 117",
    effectiveFrom: "31/08/2026",
    classTeacher: { name: "Ms. C. Krishnaveni", role: "Class Teacher", phone: "8555813781" },
    counsellor: { name: "Mrs. S. Jakiya parveen", role: "Counsellor", phone: "9642409786" }
  },

  academicCalendar: {
    year: "2026 - 2027",
    batch: "For 2026 Admitted Batch",
    induction: {
      title: "Induction Program (Zero Semester)",
      duration: "10.08.2026 to 29.08.2026",
      weeks: "03 weeks"
    },
    semesters: [
      {
        id: "sem1",
        name: "I Semester",
        commencement: "31.08.2026",
        instructionPeriod: "31.08.2026 to 19.12.2026 (16 weeks)",
        nextSemCommencement: "18.01.2027 (Monday)",
        exams: [
          {
            name: "I Mid-term Examinations",
            startDate: "2026-10-22",
            endDate: "2026-10-24",
            displayDates: "22.10.2026 to 24.10.2026",
            duration: "03 Days",
            status: "Completed",
            type: "Mid"
          },
          {
            name: "II Mid-term Examinations",
            startDate: "2026-12-17",
            endDate: "2026-12-19",
            displayDates: "17.12.2026 to 19.12.2026",
            duration: "03 Days",
            status: "Upcoming",
            type: "Mid",
            isNext: true
          },
          {
            name: "Preparation & End Laboratory Examinations",
            startDate: "2026-12-21",
            endDate: "2026-12-26",
            displayDates: "21.12.2026 to 26.12.2026",
            duration: "01 week",
            status: "Upcoming",
            type: "Lab"
          },
          {
            name: "End Theory Examinations (University Semester Exams)",
            startDate: "2026-12-28",
            endDate: "2027-01-08",
            displayDates: "28.12.2026 to 08.01.2027",
            duration: "02 weeks",
            status: "Upcoming",
            type: "EndTheory"
          }
        ]
      },
      {
        id: "sem2",
        name: "II Semester",
        commencement: "18.01.2027",
        instructionPeriod: "18.01.2027 to 15.05.2027 (17 weeks)",
        nextSemCommencement: "28.06.2027 (Monday) - II Year B.Tech I Sem",
        summerVacation: "07.06.2027 to 26.06.2027 (3 weeks)",
        exams: [
          {
            name: "I Mid-term Examinations",
            startDate: "2027-03-15",
            endDate: "2027-03-17",
            displayDates: "15.03.2027 to 17.03.2027",
            duration: "03 Days",
            status: "Future",
            type: "Mid"
          },
          {
            name: "II Mid-term Examinations",
            startDate: "2027-05-13",
            endDate: "2027-05-15",
            displayDates: "13.05.2027 to 15.05.2027",
            duration: "03 Days",
            status: "Future",
            type: "Mid"
          },
          {
            name: "Preparation & End Laboratory Examinations",
            startDate: "2027-05-17",
            endDate: "2027-05-22",
            displayDates: "17.05.2027 to 22.05.2027",
            duration: "01 week",
            status: "Future",
            type: "Lab"
          },
          {
            name: "End Theory Examinations",
            startDate: "2027-05-24",
            endDate: "2027-06-05",
            displayDates: "24.05.2027 to 05.06.2027",
            duration: "02 weeks",
            status: "Future",
            type: "EndTheory"
          }
        ]
      }
    ],
    officialNote: "The Mid-term Examinations should be conducted and completed as per the schedule given. For slippage of 90 instruction days in 16 weeks due to any unavoidable reasons, compensation can be made by conducting class work on second Saturdays, Sundays and other holidays, except on National Holidays and important festivals."
  },

  timetable: {
    periods: [
      { id: "p1", time: "9:30 AM - 10:30 AM", label: "Period I" },
      { id: "p2", time: "10:30 AM - 11:30 AM", label: "Period II" },
      { id: "lunch", time: "11:30 AM - 12:10 PM", label: "Lunch Break", isBreak: true },
      { id: "p3", time: "12:10 PM - 1:10 PM", label: "Period III" },
      { id: "p4", time: "1:10 PM - 2:10 PM", label: "Period IV" },
      { id: "p5", time: "2:10 PM - 3:10 PM", label: "Period V" },
      { id: "p6", time: "3:10 PM - 4:10 PM", label: "Period VI" }
    ],
    schedule: {
      "Mon": [
        { code: "EP", subject: "Physics for Advanced Computing", room: "117" },
        { code: "LA & C", subject: "Linear Algebra & Calculus", room: "117" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "PYTHON", subject: "Computational Thinking with Python", room: "117" },
        { code: "LIBRARY", subject: "Library / Reference", room: "Library" },
        { code: "LA & C", subject: "Linear Algebra & Calculus", room: "117" },
        { code: "CYBER", subject: "Cyber Security Awareness for Engineers", room: "117" }
      ],
      "Tue": [
        { code: "EG", subject: "Engineering Graphics (2 hrs)", span: 2, room: "Drawing Hall" },
        { code: "EG", subject: "Engineering Graphics", room: "Drawing Hall" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "LA & C", subject: "Linear Algebra & Calculus", room: "117" },
        { code: "PYTHON", subject: "Computational Thinking with Python", room: "117" },
        { code: "AI TOOLS", subject: "AI Tools and Applications", room: "117" },
        { code: "EP", subject: "Physics for Advanced Computing", room: "117" }
      ],
      "Wed": [
        { code: "PYTHON LAB", subject: "Python Lab (CSE LAB - 3)", span: 2, room: "CSE LAB - 3" },
        { code: "PYTHON LAB", subject: "Python Lab (CSE LAB - 3)", room: "CSE LAB - 3" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "PYTHON LAB", subject: "Python Lab Practice", room: "CSE LAB - 3" },
        { code: "PYTHON", subject: "Computational Thinking with Python", room: "117" },
        { code: "EG", subject: "Engineering Graphics (2 hrs)", span: 2, room: "Drawing Hall" },
        { code: "EG", subject: "Engineering Graphics", room: "Drawing Hall" }
      ],
      "Thu": [
        { code: "EP", subject: "Physics for Advanced Computing", room: "117" },
        { code: "LA & C", subject: "Linear Algebra & Calculus", room: "117" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "AI TOOLS", subject: "AI Tools and Applications", room: "117" },
        { code: "EP LAB", subject: "Physics Lab (3 hrs)", span: 3, room: "Physics Lab" },
        { code: "EP LAB", subject: "Physics Lab", room: "Physics Lab" },
        { code: "EP LAB", subject: "Physics Lab", room: "Physics Lab" }
      ],
      "Fri": [
        { code: "AI TOOL", subject: "AI Tool Lab (CSE Lab - 3)", span: 2, room: "CSE Lab - 3" },
        { code: "AI TOOL", subject: "AI Tool Lab", room: "CSE Lab - 3" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "EP", subject: "Physics for Advanced Computing", room: "117" },
        { code: "EW LAB", subject: "Engineering Workshop (3 hrs)", span: 3, room: "Workshop" },
        { code: "EW LAB", subject: "Engineering Workshop", room: "Workshop" },
        { code: "EW LAB", subject: "Engineering Workshop", room: "Workshop" }
      ],
      "Sat": [
        { code: "EP", subject: "Physics for Advanced Computing", room: "117" },
        { code: "CYBER", subject: "Cyber Security Awareness for Engineers", room: "117" },
        { code: "LUNCH", subject: "Lunch Break", isBreak: true },
        { code: "LA & C", subject: "Linear Algebra & Calculus", room: "117" },
        { code: "AI TOOLS", subject: "AI Tools and Applications", room: "117" },
        { code: "PYTHON", subject: "Computational Thinking with Python", room: "117" },
        { code: "EG", subject: "Engineering Graphics", room: "Drawing Hall" }
      ]
    }
  },

  facultyList: [
    { sNo: 1, course: "Physics for Advanced Computing (PHY / EP)", short: "EP", faculty: "Ms. C. Krishnaveni", phone: "8919668942", type: "Theory" },
    { sNo: 2, course: "Linear Algebra & Calculus (LA & C)", short: "LA & C", faculty: "Dr. G. Santhi", phone: "9885769573", type: "Theory" },
    { sNo: 3, course: "Engineering Graphics (EG)", short: "EG", faculty: "Mr. B. Siva Rama Krishna", phone: "7416949345", type: "Theory / Drawing" },
    { sNo: 4, course: "Computational Thinking and Problem Solving with Python (PYTHON)", short: "PYTHON", faculty: "Mr. K. Kiran Kumar", phone: "9515004993", type: "Theory" },
    { sNo: 5, course: "AI Tools and Applications (AI TOOLS)", short: "AI TOOLS", faculty: "Mr. A. Chandrasekhar", phone: "9492622848", type: "Theory & Practice" },
    { sNo: 6, course: "Physics for Advanced Computing Lab (PHY LAB / EP LAB)", short: "PHY LAB", faculty: "Ms. C. Krishnaveni", phone: "8919668942", type: "Laboratory" },
    { sNo: 7, course: "Computational Thinking Python Lab (PYTHON LAB)", short: "PYTHON LAB", faculty: "Mr. K. Kiran Kumar", phone: "9515004993", type: "Laboratory" },
    { sNo: 8, course: "Engineering Workshop (EW LAB)", short: "EW LAB", faculty: "Mr. B. Siva Rama Krishna", phone: "7416949345", type: "Workshop" },
    { sNo: 9, course: "Cyber Security Awareness for Engineers (CYBER)", short: "CYBER", faculty: "Mr. Siraj", phone: "9182329423", type: "Theory" },
    { sNo: 10, course: "NSS / NCC / Scouts & Guides / Community Service / Library / Counselling", short: "NSS/LIB", faculty: "Ms. C. Krishnaveni", phone: "8555813781", type: "Activity" }
  ],

  subjects: [
    {
      id: "lac",
      code: "26ABS101",
      title: "Linear Algebra & Calculus (LA & C)",
      faculty: "Dr. G. Santhi",
      facultyPhone: "9885769573",
      credits: 3.5,
      icon: "calculator",
      color: "blue",
      description: "Rank of Matrix, Eigenvalues, Cayley-Hamilton, Mean Value Theorems, Multivariable Calculus, and Partial Differentiation.",
      units: [
        {
          unitNumber: 1,
          title: "Matrices & System of Linear Equations",
          topics: ["Rank of a matrix by Echelon form and Normal form", "Consistency of non-homogeneous and homogeneous linear systems", "Gauss Elimination & Gauss-Jordan methods", "Eigenvalues and Eigenvectors of real symmetric matrices", "Properties of Eigenvalues"],
          summary: "Echelon form rank determination and solving AX=B by Gauss Elimination are definite 7M/10M questions."
        },
        {
          unitNumber: 2,
          title: "Eigenvalues & Quadratic Forms",
          topics: ["Cayley-Hamilton Theorem (Statement & Verification)", "Finding A^-1 and A^4 using Cayley-Hamilton", "Diagonalization of matrices", "Quadratic forms: Nature, rank, index and signature", "Reduction of quadratic form to canonical form by orthogonal transformation"],
          summary: "Cayley-Hamilton verification and Orthogonal reduction of quadratic forms are 100% recurring in JNTUA semester exams."
        },
        {
          unitNumber: 3,
          title: "Calculus (Single Variable)",
          topics: ["Rolle's Theorem, Lagrange's and Cauchy's Mean Value Theorems", "Taylor's and Maclaurin's series expansions", "Indeterminate forms and L'Hospital's Rule", "Curvature and Radius of curvature in Cartesian coordinates"],
          summary: "Verification of Cauchy's Mean Value Theorem and L'Hopital's limit evaluations."
        },
        {
          unitNumber: 4,
          title: "Multivariable Differential Calculus",
          topics: ["Partial derivatives and Euler's Theorem for homogeneous functions", "Total derivatives & Chain rule", "Jacobians and functional dependence", "Maxima and Minima of functions of two variables", "Lagrange's method of undetermined multipliers"],
          summary: "Euler's theorem proof and finding constrained extreme values with Lagrange's multiplier."
        },
        {
          unitNumber: 5,
          title: "Multiple Integrals",
          topics: ["Double integrals in Cartesian and Polar coordinates", "Change of order of integration", "Change of variables (Cartesian to Polar)", "Triple integrals and volume evaluations", "Beta and Gamma functions & properties"],
          summary: "Change of order of integration in double integrals is an essential 8M/10M question."
        }
      ],
      pyqs: [
        { question: "State and prove Cayley-Hamilton theorem. Verify it for matrix A = [[1, 2, 0], [2, -1, 0], [0, 0, -1]] and hence find A^-1.", marks: 10, frequency: "Very High" },
        { question: "Reduce the quadratic form 3x^2 + 5y^2 + 3z^2 - 2yz + 2zx - 2xy into canonical form by orthogonal transformation.", marks: 10, frequency: "Very High" },
        { question: "If u = sin^-1((x + y)/(sqrt(x) + sqrt(y))), prove that x(du/dx) + y(du/dy) = (1/2) * tan(u).", marks: 7, frequency: "High" },
        { question: "Evaluate the integral by changing the order of integration: int_0^1 int_x^1 (x / (x^2 + y^2)) dy dx.", marks: 8, frequency: "Very High" },
        { question: "Find the dimensions of a rectangular box open at top of maximum capacity whose surface area is 432 sq.cm using Lagrange multipliers.", marks: 8, frequency: "High" }
      ],
      channels: [
        { name: "Dr. Gajendra Purohit (Matrices & Calculus)", desc: "Step-by-step engineering math derivations & JNTU exam tricks", url: "https://www.youtube.com/@gajendrapurohit" },
        { name: "Saurabh Dahivadkar", desc: "Crisp revision playlists on Eigenvalues, Cayley-Hamilton & Jacobians", url: "https://www.youtube.com/@SaurabhDahivadkar" }
      ],
      cheatSheet: [
        { title: "Eigenvalue Properties", formula: "Sum of Eigenvalues = Trace(A) | Product of Eigenvalues = Det(A)" },
        { title: "Euler's Theorem", formula: "x(du/dx) + y(du/dy) = n * u (degree n)" },
        { title: "Jacobian Invertibility", formula: "J(u,v / x,y) * J(x,y / u,v) = 1" },
        { title: "Beta-Gamma Relation", formula: "B(m,n) = [Gamma(m) * Gamma(n)] / Gamma(m + n)" }
      ]
    },
    {
      id: "phy",
      code: "26ABS102",
      title: "Physics for Advanced Computing (PHY / EP)",
      faculty: "Ms. C. Krishnaveni",
      facultyPhone: "8919668942",
      credits: 3.5,
      icon: "atom",
      color: "purple",
      description: "Quantum Mechanics, Wave Optics, Lasers, Optical Fibers, and Semiconductor Physics for Computing Hardware.",
      units: [
        {
          unitNumber: 1,
          title: "Wave Optics (Interference & Diffraction)",
          topics: ["Interference in thin films by reflection & transmission", "Newton's Rings experiment (determination of wavelength & refractive index)", "Fraunhofer diffraction at single slit and double slit", "Diffraction grating & grating spectrum", "Polarization by reflection & Brewster's Law"],
          summary: "Derivation for diameter of dark rings in Newton's rings experiment D_n = sqrt(4 * n * lambda * R)."
        },
        {
          unitNumber: 2,
          title: "Lasers & Optical Fiber Communication",
          topics: ["Absorption, Spontaneous and Stimulated emissions (Einstein's A & B coefficients)", "Population Inversion & Ruby / He-Ne Lasers working", "Semiconductor diode laser for high-speed optical links", "Principle of Optical Fiber, Total Internal Reflection", "Acceptance angle, Numerical Aperture (NA) derivation", "Step index vs Graded index fibers"],
          summary: "He-Ne laser construction diagram and Numerical Aperture NA = sqrt(n1^2 - n2^2) derivation."
        },
        {
          unitNumber: 3,
          title: "Quantum Computing Foundations",
          topics: ["De Broglie matter waves & Heisenberg's Uncertainty Principle", "Schrödinger's time-independent wave equation", "Physical significance of wave function psi", "Particle in a 1D potential well (infinite box)", "Concept of Qubits and Quantum Superposition in computing"],
          summary: "Derive Schrödinger wave equation and energy eigenvalues E_n = (n^2 h^2)/(8 m L^2)."
        },
        {
          unitNumber: 4,
          title: "Semiconductor Physics for Computing",
          topics: ["Direct & Indirect bandgap semiconductors", "Intrinsic & Extrinsic semiconductors (Carrier concentration)", "Fermi level variation with temperature & doping", "Hall Effect, Hall voltage & Hall coefficient derivation", "Applications of Hall effect in magnetic sensors and computing"],
          summary: "Hall coefficient R_H = 1/(n*e) derivation is heavily tested."
        },
        {
          unitNumber: 5,
          title: "Nanotechnology & Advanced Computing Materials",
          topics: ["Introduction to Nanomaterials (Quantum dots, Quantum wires, Quantum wells)", "Carbon Nanotubes (CNTs) - SWCNT & MWCNT synthesis and electrical properties", "Graphene in next-gen transistors and high-speed processors", "Spintronics overview and Magnetic RAM (MRAM) basics"],
          summary: "Carbon Nanotubes properties and Graphene in ultra-fast transistor computing."
        }
      ],
      pyqs: [
        { question: "Derive the expression for diameter of dark and bright rings in Newton's Rings experiment.", marks: 10, frequency: "Very High" },
        { question: "Derive Schrödinger's time-independent wave equation. Solve it for a particle confined in a 1D box.", marks: 10, frequency: "Very High" },
        { question: "Explain the construction and working of He-Ne laser with neat energy level diagram.", marks: 8, frequency: "High" },
        { question: "Define Numerical Aperture. Derive expression for NA and Acceptance Angle of an optical fiber.", marks: 7, frequency: "Very High" },
        { question: "Explain Hall Effect. Derive the expression for Hall coefficient and state its applications in computing.", marks: 8, frequency: "High" }
      ],
      channels: [
        { name: "NPTEL Engineering Physics", desc: "Foundational quantum mechanics, optics, and solid state physics", url: "https://www.youtube.com/@nptelhrd" },
        { name: "Physics Galaxy", desc: "Detailed wave optics and laser mechanism videos", url: "https://www.youtube.com/@physicsgalaxy" }
      ],
      cheatSheet: [
        { title: "Newton's Rings Diameter", formula: "D_n = sqrt(4 * n * lambda * R) (Dark Ring)" },
        { title: "Numerical Aperture", formula: "NA = sin(theta_a) = sqrt(n_core^2 - n_cladding^2)" },
        { title: "Particle in 1D Box", formula: "E_n = (n^2 * h^2) / (8 * m * L^2)" },
        { title: "Hall Coefficient", formula: "R_H = 1 / (n * e) = (V_H * w) / (I * B)" }
      ]
    },
    {
      id: "python",
      code: "26AES103",
      title: "Computational Thinking & Problem Solving with Python",
      faculty: "Mr. K. Kiran Kumar",
      facultyPhone: "9515004993",
      credits: 3.0,
      icon: "code",
      color: "emerald",
      description: "Python Fundamentals, Control Structures, Strings, Lists, Tuples, Dictionaries, Functions, File I/O, and OOP Foundations.",
      units: [
        {
          unitNumber: 1,
          title: "Computational Thinking & Python Basics",
          topics: ["Algorithms, Flowcharts, Pseudo-code and computational logic", "Python interpreter, interactive mode vs script mode", "Variables, Data Types (int, float, complex, bool, str)", "Operators: Arithmetic, Relational, Logical, Bitwise, Assignment, Identity (is), Membership (in)", "Operator precedence & expressions"],
          summary: "Precedence of operators, difference between == and 'is', and basic I/O with formatted print f-strings."
        },
        {
          unitNumber: 2,
          title: "Control Flow & Iteration",
          topics: ["Conditional statements: if, if-else, elif ladder, nested if", "Iterative loops: while loop, for loop with range()", "Loop control: break, continue, pass, else with loops", "Pattern printing algorithms and number logic (Armstrong, Prime, Fibonacci, Palindrome)"],
          summary: "Nested loops for number logic (prime check, Armstrong numbers) and loop-else constructs."
        },
        {
          unitNumber: 3,
          title: "Data Structures (Strings, Lists, Tuples, Sets, Dicts)",
          topics: ["Strings: Indexing, slicing, immutability, string methods (split, join, replace, find)", "Lists: Dynamic sizing, indexing, slicing, list comprehension, methods (append, extend, pop, sort)", "Tuples: Immutability, tuple packing & unpacking", "Sets: Set operations (union, intersection, difference)", "Dictionaries: Keys-values, dict methods, nested dictionaries"],
          summary: "List comprehension syntax and dictionary operations are major scoring sections in mid & sem exams."
        },
        {
          unitNumber: 4,
          title: "Functions, Modules & Recursion",
          topics: ["Defining functions, function calls, return statement", "Arguments: Positional, keyword, default, variable-length (*args, **kwargs)", "Scope of variables (Local vs Global, global keyword)", "Recursive functions: Factorial, GCD, Tower of Hanoi", "Lambda functions, map(), filter(), reduce()", "Standard library modules: math, random, sys"],
          summary: "Variable-length arguments (*args, **kwargs) and recursive algorithms."
        },
        {
          unitNumber: 5,
          title: "File Handling & Exception Handling",
          topics: ["File operations: open(), read(), readline(), readlines(), write(), close()", "Working with files using 'with' statement (context managers)", "Reading and writing CSV files", "Exception handling: try, except, else, finally blocks", "Raising custom exceptions and built-in error types"],
          summary: "Exception handling blocks (try-except-else-finally) and reading/writing structured text/CSV files."
        }
      ],
      pyqs: [
        { question: "Explain the differences between List, Tuple, Set and Dictionary in Python with syntax and examples.", marks: 10, frequency: "Very High" },
        { question: "Write a Python program to multiply two matrices using nested lists and nested loops.", marks: 8, frequency: "Very High" },
        { question: "Explain *args and **kwargs in Python functions with working demonstration programs.", marks: 7, frequency: "High" },
        { question: "Explain Exception Handling in Python using try, except, else and finally blocks with a code example.", marks: 8, frequency: "Very High" },
        { question: "Write a Python program to count frequency of each word in a text file using dictionary.", marks: 7, frequency: "High" }
      ],
      channels: [
        { name: "CodeWithHarry (Python for Beginners)", desc: "Comprehensive Hindi Python series covering all university syllabus topics", url: "https://www.youtube.com/@CodeWithHarry" },
        { name: "Telusko (Python Full Course)", desc: "Crystal clear concept breakdowns on Python data structures & OOP", url: "https://www.youtube.com/@Telusko" },
        { name: "freeCodeCamp Python", desc: "Deep hands-on problem solving and algorithmic thinking", url: "https://www.youtube.com/@freecodecamp" }
      ],
      cheatSheet: [
        { title: "List Comprehension", formula: "[x**2 for x in range(10) if x % 2 == 0]" },
        { title: "Dictionary Comprehension", formula: "{k: v for k, v in zip(keys, values)}" },
        { title: "Context Manager File I/O", formula: "with open('data.txt', 'r') as f: content = f.read()" },
        { title: "Variable Arguments", formula: "def func(*args, **kwargs): # args=tuple, kwargs=dict" }
      ]
    },
    {
      id: "eg",
      code: "26AES104",
      title: "Engineering Graphics (EG)",
      faculty: "Mr. B. Siva Rama Krishna",
      facultyPhone: "7416949345",
      credits: 3.0,
      icon: "pen-tool",
      color: "rose",
      description: "Engineering Curves, Scales, Orthographic Projections, Projection of Lines & Solids, Isometric Views, and CAD Tools.",
      units: [
        {
          unitNumber: 1,
          title: "Curves used in Engineering & Scales",
          topics: ["Conic sections: Ellipse, Parabola, Hyperbola (Eccentricity method)", "Cycloidal curves: Cycloid, Epicycloid, Hypocycloid", "Involute of circle and regular polygons", "Plain scales, Diagonal scales, and Vernier scales"],
          summary: "Construction of Diagonal Scale and Ellipse by Eccentricity method."
        },
        {
          unitNumber: 2,
          title: "Orthographic Projections & Points/Lines",
          topics: ["Principles of orthographic projection (1st angle vs 3rd angle)", "Projections of points in 4 quadrants", "Projections of straight lines inclined to one and both planes (HP and VP)", "Determining True Length and True Inclinations (theta & phi)", "Traces of a straight line (HT and VT)"],
          summary: "Straight line inclined to both HP & VP (finding True Length and apparent angles) is a guaranteed 10M problem."
        },
        {
          unitNumber: 3,
          title: "Projections of Planes & Solids",
          topics: ["Projections of regular planes (circular, square, triangular, hexagonal) inclined to both planes", "Projections of regular solids: Prisms, Pyramids, Cylinders, Cones with axis inclined to HP and VP", "Auxiliary plane projections"],
          summary: "Pentagonal/Hexagonal pyramid resting on HP with axis inclined to VP."
        },
        {
          unitNumber: 4,
          title: "Sections of Solids & Development of Surfaces",
          topics: ["Section planes perpendicular to one plane and inclined to other", "True shape of sections", "Development of lateral surfaces of prisms, cylinders, pyramids, and truncated cones", "Applications in duct design and sheet metal fabrication"],
          summary: "Development of lateral surface of truncated cone or hexagonal prism."
        },
        {
          unitNumber: 5,
          title: "Isometric Projection & CAD Overview",
          topics: ["Isometric scale and Isometric view vs Isometric projection", "Isometric projections of simple solids and composite solids", "Conversion of orthographic views into isometric views and vice-versa", "Basic 2D drafting commands in CAD software"],
          summary: "Converting 3D isometric pictorial block into Front View, Top View and Side View."
        }
      ],
      pyqs: [
        { question: "A line AB 80mm long has end A 20mm above HP and 30mm in front of VP. The line is inclined at 30 deg to HP and 45 deg to VP. Draw projections.", marks: 12, frequency: "Very High" },
        { question: "Construct a diagonal scale of R.F. = 1/40 to read meters, decimeters and centimeters up to 6 meters. Mark 4.56 m on it.", marks: 10, frequency: "Very High" },
        { question: "A hexagonal pyramid of base side 30mm and axis length 60mm rests on an edge of its base on HP with axis inclined at 45 deg to HP. Draw projections.", marks: 12, frequency: "Very High" },
        { question: "Draw the isometric projection of a sphere of diameter 40mm placed centrally on top of a square prism of base 50mm and height 25mm.", marks: 10, frequency: "High" },
        { question: "Differentiate between First Angle and Third Angle projection with standard symbols.", marks: 6, frequency: "High" }
      ],
      channels: [
        { name: "Manas Patnaik", desc: "India's highest rated video teacher for Engineering Drawing & Solids", url: "https://www.youtube.com/@ManasPatnaik" },
        { name: "Tikle's Academy", desc: "Instrument-by-instrument drawing tutorials with exam paper questions", url: "https://www.youtube.com/@TiklesAcademy" }
      ],
      cheatSheet: [
        { title: "First Angle Projection", formula: "Object between Observer & Plane (Top View is BELOW Front View)" },
        { title: "Isometric Scale Ratio", formula: "Isometric Length = True Length * sqrt(2/3) approx 0.816 * True Length" },
        { title: "Representative Fraction", formula: "R.F. = Drawing Dimension / Actual Object Dimension" }
      ]
    },
    {
      id: "aitools",
      code: "26AES105",
      title: "AI Tools and Applications (AI TOOLS)",
      faculty: "Mr. A. Chandrasekhar",
      facultyPhone: "9492622848",
      credits: 2.0,
      icon: "cpu",
      color: "amber",
      description: "Generative AI, Prompt Engineering, Large Language Models (LLMs), AI Tools for Coding, Research, Design, and AI Ethics.",
      units: [
        {
          unitNumber: 1,
          title: "Introduction to Artificial Intelligence & Generative AI",
          topics: ["Evolution of AI: Narrow AI vs General AI vs Super AI", "What is Generative AI? Differences between Discriminative & Generative AI", "Overview of Deep Learning, Foundation Models, and Transformers architecture", "Applications of GenAI in engineering, software, education, and healthcare"],
          summary: "Differences between Discriminative and Generative AI, and Transformer self-attention concept."
        },
        {
          unitNumber: 2,
          title: "Prompt Engineering Foundations",
          topics: ["What is Prompt Engineering? Anatomy of an effective prompt", "Prompting techniques: Zero-shot, Few-shot, Chain-of-Thought (CoT), Role prompting", "Context window, Temperature, Top-p, and System Prompts", "Avoiding hallucinations and bias in LLM outputs"],
          summary: "Comparison of Zero-shot, Few-shot, and Chain-of-Thought prompting techniques."
        },
        {
          unitNumber: 3,
          title: "AI Tools for Software Development & Research",
          topics: ["AI Coding Assistants: GitHub Copilot, Cursor, ChatGPT for code generation and debugging", "AI for Documentation: Generating READMEs, Docstrings, and UML diagrams", "Research & Literature review tools: Consensus, Elicit, Perplexity AI, Semantic Scholar", "Data analysis with AI: Advanced data analysis in ChatGPT / Claude"],
          summary: "Using AI for automated test-case generation, code refactoring, and research paper synthesis."
        },
        {
          unitNumber: 4,
          title: "AI Tools for Media, Audio & Visual Design",
          topics: ["Text-to-Image Generation models: DALL-E 3, Midjourney, Stable Diffusion", "Prompt crafting for high-precision visual assets and diagrams", "AI Video and Voice tools: Runway, ElevenLabs, Synthesia", "Presentation & UI design tools: Canva AI, Gamma App, Figma AI plugins"],
          summary: "Diffusion model basics and generating high-resolution diagrams for technical reports."
        },
        {
          unitNumber: 5,
          title: "AI Ethics, Governance & Future Horizons",
          topics: ["Intellectual property rights (IPR) and copyright in AI-generated content", "Data privacy, bias, and fairness in machine learning algorithms", "Security vulnerabilities: Prompt injection attacks, Jailbreaking, Data poisoning", "Responsible AI guidelines and ethical considerations for engineers"],
          summary: "Prompt injection vulnerabilities and Responsible AI principles."
        }
      ],
      pyqs: [
        { question: "Explain the architecture and working principle of Generative AI. Differentiate between Discriminative and Generative models.", marks: 10, frequency: "Very High" },
        { question: "What is Prompt Engineering? Explain Zero-shot, Few-shot, and Chain-of-Thought prompting with clear examples.", marks: 10, frequency: "Very High" },
        { question: "Discuss ethical issues in AI including algorithmic bias, data privacy, hallucination and copyright infringements.", marks: 8, frequency: "High" },
        { question: "Explain how AI coding assistants (e.g. Copilot, ChatGPT) assist developers in debugging, refactoring, and test generation.", marks: 7, frequency: "High" },
        { question: "What are prompt injection attacks and jailbreaking in LLMs? How can they be mitigated?", marks: 7, frequency: "High" }
      ],
      channels: [
        { name: "DeepLearning.AI", desc: "Andrew Ng's official Prompt Engineering and GenAI short courses", url: "https://www.youtube.com/@Deeplearningai" },
        { name: "Two Minute Papers", desc: "Fast-paced visual breakdowns of breakthrough AI research and models", url: "https://www.youtube.com/@TwoMinutePapers" }
      ],
      cheatSheet: [
        { title: "Prompt Framework", formula: "Role + Task + Context + Constraints + Output Format" },
        { title: "Temperature Setting", formula: "0.0 (Deterministic / Code) to 1.0 (Creative / Brainstorming)" },
        { title: "Chain-of-Thought", formula: "'Think step by step before arriving at the final conclusion'" }
      ]
    },
    {
      id: "cyber",
      code: "26ABS106",
      title: "Cyber Security Awareness for Engineers (CYBER)",
      faculty: "Mr. Siraj",
      facultyPhone: "9182329423",
      credits: 1.5,
      icon: "shield",
      color: "red",
      description: "CIA Triad, Common Cyber Threats, Malware, Social Engineering, Cryptography Basics, Network Defense, and Cyber Laws.",
      units: [
        {
          unitNumber: 1,
          title: "Cyber Security Fundamentals",
          topics: ["Definition of Cyberspace, Cyber Security and Cyber Crime", "The CIA Triad: Confidentiality, Integrity, and Availability", "Authentication, Authorization, Non-Repudiation, and Auditing", "Types of Hackers: White Hat, Black Hat, Grey Hat, Hacktivists"],
          summary: "Detailed explanation of the CIA Triad with real-world banking and web application examples."
        },
        {
          unitNumber: 2,
          title: "Threat Landscape & Malware Classification",
          topics: ["Malware types: Viruses, Worms, Trojan Horses, Ransomware, Spyware, Adware, Rootkits", "Attack vectors: Denial of Service (DoS) and Distributed DoS (DDoS)", "Man-in-the-Middle (MitM) attacks and SQL Injection basics", "Zero-day vulnerabilities and exploitation"],
          summary: "Difference between Virus, Worm, and Trojan Horse, and how DDoS attacks operate."
        },
        {
          unitNumber: 3,
          title: "Social Engineering & Human Vulnerabilities",
          topics: ["Techniques: Phishing, Spear Phishing, Smishing, Vishing, Whaling", "Baiting, Pretexting, Tailgating, Shoulder Surfing, Scareware", "Password hygiene: Multi-Factor Authentication (MFA/2FA), Password Managers", "Identity theft and digital footprint safety"],
          summary: "Mechanisms of Phishing vs Spear Phishing and why MFA is essential."
        },
        {
          unitNumber: 4,
          title: "Network Security & Cryptography Essentials",
          topics: ["Symmetric vs Asymmetric Key Cryptography (AES vs RSA overview)", "Hashing functions (SHA-256, MD5) and digital signatures", "Firewalls, Intrusion Detection Systems (IDS), Intrusion Prevention Systems (IPS)", "Virtual Private Networks (VPN) and secure protocols (HTTPS, SSH, SSL/TLS)"],
          summary: "Symmetric vs Asymmetric encryption and how HTTPS secures communication."
        },
        {
          unitNumber: 5,
          title: "Cyber Laws & Indian IT Act",
          topics: ["Information Technology (IT) Act 2000 and 2008 Amendments", "Key Sections: Section 65 (Source code tampering), 66 (Hacking), 66C (Identity theft), 66D (Cheating by personation), 66E (Privacy violation)", "Cyber crime reporting procedures (cybercrime.gov.in) and incident handling", "Best security practices for engineering students and developers"],
          summary: "Key sections of IT Act 2000 (Section 65, 66, 66C, 66D, 66E) and student digital safety."
        }
      ],
      pyqs: [
        { question: "Explain the CIA Triad in Cyber Security with appropriate diagrams and engineering examples.", marks: 8, frequency: "Very High" },
        { question: "Classify different types of Malware (Virus, Worm, Trojan, Ransomware, Spyware) and their impact.", marks: 8, frequency: "Very High" },
        { question: "What is Social Engineering? Explain Phishing, Spear Phishing, Vishing, and Smishing with mitigation steps.", marks: 8, frequency: "Very High" },
        { question: "Differentiate between Symmetric and Asymmetric key cryptography. What is the role of Hashing?", marks: 8, frequency: "High" },
        { question: "Explain key sections of the Indian Information Technology (IT) Act 2000 regarding cyber offences.", marks: 8, frequency: "High" }
      ],
      channels: [
        { name: "NetworkChuck", desc: "Fun, highly visual cyber security, hacking defense, and networking tutorials", url: "https://www.youtube.com/@NetworkChuck" },
        { name: "John Hammond", desc: "Real-world malware analysis, cyber attacks, and cyber defense walkthroughs", url: "https://www.youtube.com/@_JohnHammond" }
      ],
      cheatSheet: [
        { title: "CIA Triad", formula: "Confidentiality (Encryption) + Integrity (Hashing) + Availability (Redundancy)" },
        { title: "Symmetric vs Asymmetric", formula: "Symmetric: 1 shared key (AES) | Asymmetric: Public & Private key pair (RSA)" },
        { title: "IT Act Key Section", formula: "Section 66 = Computer-related offences (Hacking) | Section 66C = Identity Theft" }
      ]
    }
  ],

  labPrograms: [
    {
      id: "py1",
      title: "1. Armstrong, Prime & Fibonacci Number Check",
      category: "Loops & Math",
      description: "Python program to verify Armstrong numbers, test for prime numbers, and generate Fibonacci sequence using clean modular functions.",
      code: `def is_armstrong(num):
    """Check if number equals sum of its digits raised to power of num of digits"""
    s = str(num)
    n = len(s)
    total = sum(int(digit) ** n for digit in s)
    return total == num

def is_prime(num):
    """Check if integer > 1 has no positive divisors other than 1 and itself"""
    if num <= 1:
        return False
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True

def generate_fibonacci(terms):
    """Generate first n terms of Fibonacci series"""
    if terms <= 0:
        return []
    fib = [0, 1]
    while len(fib) < terms:
        fib.append(fib[-1] + fib[-2])
    return fib[:terms]

# Demonstration
test_num = int(input("Enter an integer to inspect: "))
print(f"Is {test_num} an Armstrong Number? {'YES' if is_armstrong(test_num) else 'NO'}")
print(f"Is {test_num} a Prime Number? {'YES' if is_prime(test_num) else 'NO'}")
print(f"First 10 Fibonacci numbers: {generate_fibonacci(10)}")`,
      inputExample: "153",
      outputExample: "Is 153 an Armstrong Number? YES (1^3 + 5^3 + 3^3 = 153)\nIs 153 a Prime Number? NO\nFirst 10 Fibonacci numbers: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]",
      complexity: "Armstrong: O(log10 n), Prime: O(sqrt(n)), Fibonacci: O(k)"
    },
    {
      id: "py2",
      title: "2. Matrix Addition & Multiplication using Nested Lists",
      category: "Nested Lists & Matrices",
      description: "Perform matrix addition and matrix multiplication verifying dimension compatibility.",
      code: `def input_matrix(rows, cols, name="A"):
    print(f"Enter elements of Matrix {name} ({rows}x{cols}) row-wise:")
    matrix = []
    for i in range(rows):
        row = list(map(int, input(f"Row {i+1}: ").split()))
        matrix.append(row)
    return matrix

def multiply_matrices(A, B):
    r1, c1 = len(A), len(A[0])
    r2, c2 = len(B), len(B[0])
    
    if c1 != r2:
        raise ValueError("Multiplication impossible! Columns of A must equal Rows of B.")
    
    result = [[0 for _ in range(c2)] for _ in range(r1)]
    
    for i in range(r1):
        for j in range(c2):
            for k in range(c1):
                result[i][j] += A[i][k] * B[k][j]
    return result

# Example 2x2 matrices
A = [[1, 2], [3, 4]]
B = [[2, 0], [1, 2]]

product = multiply_matrices(A, B)
print("Matrix A:", A)
print("Matrix B:", B)
print("Product (A x B):")
for row in product:
    print(row)`,
      inputExample: "A = [[1,2],[3,4]], B = [[2,0],[1,2]]",
      outputExample: "Product (A x B):\n[4, 4]\n[10, 8]",
      complexity: "Time: O(r1 * c2 * c1), Space: O(r1 * c2)"
    },
    {
      id: "py3",
      title: "3. Word Frequency Counter using Dictionary & File I/O",
      category: "Strings & Dictionaries",
      description: "Count the frequency of each unique word in a given text string or file using a Python dictionary and sort by occurrences.",
      code: `import string

def count_word_frequencies(text):
    clean_text = text.translate(str.maketrans('', '', string.punctuation)).lower()
    words = clean_text.split()
    
    freq_dict = {}
    for word in words:
        freq_dict[word] = freq_dict.get(word, 0) + 1
        
    return freq_dict

sample_text = """Artificial Intelligence and Python programming empower modern engineering. 
Python is easy to learn and Python is powerful for Artificial Intelligence."""

freq = count_word_frequencies(sample_text)
print("--- Word Frequency Report ---")
for word, count in sorted(freq.items(), key=lambda item: item[1], reverse=True):
    print(f"{word:15} : {count}")`,
      inputExample: "Text with repeated words",
      outputExample: "python : 3\nartificial : 2\nintelligence : 2\nand : 2\nis : 2...",
      complexity: "Time: O(N), Space: O(Unique words)"
    },
    {
      id: "py4",
      title: "4. Recursive Binary Search with Error Handling",
      category: "Recursion & Algorithms",
      description: "Search for a target value in an ordered sequence using divide-and-conquer binary search algorithm in Python.",
      code: `def binary_search_recursive(arr, low, high, target):
    if low > high:
        return -1
    
    mid = (low + high) // 2
    
    if arr[mid] == target:
        return mid
    elif arr[mid] > target:
        return binary_search_recursive(arr, low, mid - 1, target)
    else:
        return binary_search_recursive(arr, mid + 1, high, target)

data = [11, 23, 34, 45, 56, 67, 78, 89, 90, 99]
target_val = 56

idx = binary_search_recursive(data, 0, len(data) - 1, target_val)

if idx != -1:
    print(f"Element {target_val} found at index {idx} (Position {idx + 1}).")
else:
    print(f"Element {target_val} not found in array.")`,
      inputExample: "data = [11, 23, 34, 45, 56, 67], target = 56",
      outputExample: "Element 56 found at index 4 (Position 5).",
      complexity: "Time: O(log n), Space: O(log n) call stack"
    },
    {
      id: "py5",
      title: "5. Student Gradebook OOP with CSV Export",
      category: "OOP & File I/O",
      description: "Class-based student management system that computes grade points, percentage, and writes report cards to a CSV file.",
      code: `import csv

class Student:
    def __init__(self, roll_no, name, marks):
        self.roll_no = roll_no
        self.name = name
        self.marks = marks
        self.total = sum(marks)
        self.percentage = self.total / len(marks)
        self.status = "PASS" if all(m >= 40 for m in marks) else "FAIL"

    def get_row(self):
        return [self.roll_no, self.name, self.total, f"{self.percentage:.2f}%", self.status]

students = [
    Student(101, "Satish Kumar", [88, 92, 85, 90]),
    Student(102, "Rahul Varma",  [72, 65, 80, 78]),
    Student(103, "Anjali Sharma", [95, 91, 94, 98])
]

filename = "student_report.csv"
with open(filename, mode="w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Roll No", "Name", "Total", "Percentage", "Status"])
    for s in students:
        writer.writerow(s.get_row())

print(f"Successfully exported {len(students)} student records to '{filename}'!")
for s in students:
    print(f"[{s.roll_no}] {s.name:15} Total: {s.total}/400 ({s.percentage:.1f}%) - {s.status}")`,
      inputExample: "Student objects with subject marks",
      outputExample: "[101] Satish Kumar    Total: 355/400 (88.8%) - PASS...",
      complexity: "Time: O(N), Space: O(N)"
    }
  ],

  quizQuestions: [
    {
      id: 1,
      subject: "Linear Algebra & Calculus",
      question: "According to the Cayley-Hamilton Theorem, every square matrix A satisfies:",
      options: [
        "Its own characteristic equation",
        "The trace determinant equality",
        "The orthogonal transformation equation",
        "Its transpose conjugate identity"
      ],
      answer: 0,
      explanation: "The Cayley-Hamilton theorem states that every square matrix satisfies its own characteristic polynomial equation |A - lambda * I| = 0."
    },
    {
      id: 2,
      subject: "Physics for Advanced Computing",
      question: "In an optical fiber, light propagates through the core primarily via:",
      options: [
        "Continuous refraction",
        "Total Internal Reflection (TIR)",
        "Spontaneous emission",
        "Diffraction at cladding boundaries"
      ],
      answer: 1,
      explanation: "Light travels through an optical fiber by Total Internal Reflection (TIR), provided the angle of incidence exceeds the critical angle and core refractive index > cladding refractive index."
    },
    {
      id: 3,
      subject: "Python Programming",
      question: "What is the output of the following Python expression?\n[x**2 for x in range(5) if x % 2 != 0]",
      options: [
        "[0, 4, 16]",
        "[1, 9]",
        "[1, 4, 9]",
        "[0, 1, 4, 9, 16]"
      ],
      answer: 1,
      explanation: "range(5) gives 0, 1, 2, 3, 4. Odd numbers are 1 and 3. Their squares are 1**2 = 1 and 3**2 = 9."
    },
    {
      id: 4,
      subject: "AI Tools & Applications",
      question: "In prompt engineering, what does 'Few-Shot Prompting' mean?",
      options: [
        "Asking the AI model to reply in less than 5 words",
        "Providing the model with a few exemplar demonstrations before asking the query",
        "Limiting the prompt to a low temperature setting",
        "Training a brand new LLM from scratch with few images"
      ],
      answer: 1,
      explanation: "Few-shot prompting provides the language model with a few input-output demonstration pairs inside the prompt to guide its reasoning and format."
    },
    {
      id: 5,
      subject: "Cyber Security",
      question: "In the CIA Triad of Cyber Security, what does the letter 'I' represent?",
      options: [
        "Identification",
        "Integrity",
        "Interception",
        "Inspection"
      ],
      answer: 1,
      explanation: "The CIA Triad stands for Confidentiality, Integrity, and Availability. Integrity ensures data cannot be modified or tampered with by unauthorized parties."
    },
    {
      id: 6,
      subject: "Engineering Graphics",
      question: "What is the ratio of Isometric Length to True Length in isometric projections?",
      options: [
        "sqrt(2 / 3) ≈ 0.816",
        "sqrt(3 / 2) ≈ 1.225",
        "1 / sqrt(2) ≈ 0.707",
        "1.0 (True scale)"
      ],
      answer: 0,
      explanation: "Isometric length equals True Length * sqrt(2/3) ≈ 0.816 * True Length, due to 45° vs 30° projection angle."
    },
    {
      id: 7,
      subject: "Physics for Advanced Computing",
      question: "The energy of a quantum particle confined in a 1D potential well of width L is proportional to:",
      options: [
        "n",
        "n^2",
        "1 / n",
        "sqrt(n)"
      ],
      answer: 1,
      explanation: "Energy levels are given by E_n = (n^2 * h^2) / (8 * m * L^2), meaning energy is directly proportional to n^2."
    },
    {
      id: 8,
      subject: "Cyber Security",
      question: "Which section of the Indian Information Technology (IT) Act deals with penalties for hacking and tampering with computer systems?",
      options: [
        "Section 66",
        "Section 12",
        "Section 420",
        "Section 302"
      ],
      answer: 0,
      explanation: "Section 66 of the Information Technology Act 2000 penalizes computer-related offences, including hacking, unauthorized access, and virus dissemination."
    }
  ]
};
