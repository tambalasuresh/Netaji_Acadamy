/**
 * Shared Course Catalog for Netaji Institute of Computer Education & NICE Academy
 * Used by both index.html (script.js) and course-details.html (course-details.js)
 */

window.NETAJI_COURSES = [
  {
    id: "basic-computers",
    category: "software",
    categoryLabel: "Software",
    icon: "💻",
    title: "Basic Computers",
    teTitle: "బేసిక్ కంప్యూటర్స్",
    desc: "Essential computer fundamentals, Windows, typing mastery, and internet skills for beginners.",
    meta: "Practical Lab",
    minDuration: "2 Months",
    maxDuration: "3 Months",
    dailySchedule: "1.5 Hrs / Day (Theory + Lab)",
    eligibility: "School Students & Beginners",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Confidently operate Windows desktop, files, folders & system settings",
      "Build fast, accurate English typing and document formatting habits",
      "Use Notepad, WordPad, and MS Paint for everyday tasks",
      "Browse the internet safely, use Gmail, and submit online applications"
    ],
    syllabus: [
      {
        topic: "Introduction to Computers",
        subtopics: ["What is a Computer & Characteristics", "Generations & Types of Computers", "Input, Output & Processing Devices", "Memory Units (RAM, ROM, HDD, SSD)"]
      },
      {
        topic: "Windows Operating System",
        subtopics: ["Desktop, Taskbar & Start Menu", "Files, Folders & Directory Structure", "Control Panel & System Settings", "Essential Keyboard Shortcuts"]
      },
      {
        topic: "Typing, Notepad, WordPad & MS Paint",
        subtopics: ["Touch Typing Speed & Accuracy", "Notepad Plain-Text Editing", "WordPad Document Formatting", "MS Paint Drawing & Image Tools"]
      },
      {
        topic: "Internet, Email & Digital Safety",
        subtopics: ["Web Browsers & Effective Search", "Creating & Using Gmail / Email", "Downloading, Uploads & Online Forms", "Cyber Hygiene & Safe Browsing"]
      }
    ]
  },
  {
    id: "ms-office",
    category: "software",
    categoryLabel: "Software",
    icon: "📊",
    title: "MS Office",
    teTitle: "ఎం.ఎస్ ఆఫీస్",
    desc: "Office productivity training covering MS Word, Excel formulas, PowerPoint & documentation.",
    meta: "Job-Ready Skill",
    minDuration: "2 Months",
    maxDuration: "3 Months",
    dailySchedule: "1.5 Hrs / Day (Practical Focus)",
    eligibility: "10th / Inter / Degree / Job Seekers",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Draft professional letters, resumes, tables, and mail-merge documents in Word",
      "Automate calculations, budgets, and reports using Excel formulas & charts",
      "Design impactful slide decks and animations in PowerPoint",
      "Prepare office-ready PDF reports and printable business sheets"
    ],
    syllabus: [
      {
        topic: "Microsoft Word (Documentation)",
        subtopics: ["Page Setup, Margins & Formatting", "Tables, Headers, Footers & Watermarks", "Mail Merge & Resume Design", "PDF Export & Print Layout"]
      },
      {
        topic: "Microsoft Excel (Spreadsheets)",
        subtopics: ["Cells, Rows, Columns & Data Types", "SUM, AVERAGE, IF, VLOOKUP Formulas", "Charts, Sorting & Data Filtering", "Pivot Tables & Attendance Sheets"]
      },
      {
        topic: "Microsoft PowerPoint (Presentations)",
        subtopics: ["Slide Masters, Themes & Layouts", "SmartArt, Charts & Media Embedding", "Slide Transitions & Animations", "Presenter View & Slide Show Delivery"]
      }
    ]
  },
  {
    id: "c-cpp",
    category: "software",
    categoryLabel: "Software",
    icon: "⚙️",
    title: "C & C++",
    teTitle: "సి & సి++ ప్రోగ్రామింగ్",
    desc: "Strong programming foundation covering logic building, pointers, OOP concepts & college prep.",
    meta: "Core Coding",
    minDuration: "3 Months",
    maxDuration: "4 Months",
    dailySchedule: "1.5 Hrs / Day (Coding Lab)",
    eligibility: "Inter / Diploma / Degree / B.Tech",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Master algorithmic thinking, loops, arrays, and function design in C",
      "Understand memory allocation, pointers, structures, and file I/O",
      "Apply Object-Oriented Programming (Classes, Inheritance, Polymorphism) in C++",
      "Solve college lab programs and technical interview coding questions"
    ],
    syllabus: [
      {
        topic: "C Programming Fundamentals",
        subtopics: ["Variables, Data Types & Operators", "Conditional Statements (if-else, switch)", "Loops (for, while, do-while)", "Functions & Recursion"]
      },
      {
        topic: "Arrays, Pointers & Structures in C",
        subtopics: ["1D & 2D Arrays and Strings", "Pointers & Dynamic Memory", "Structures, Unions & File Handling"]
      },
      {
        topic: "Object-Oriented Programming with C++",
        subtopics: ["Classes, Objects & Constructors", "Inheritance & Polymorphism", "Encapsulation & Templates"]
      }
    ]
  },
  {
    id: "java",
    category: "software",
    categoryLabel: "Software",
    icon: "☕",
    title: "Java",
    teTitle: "జావా",
    desc: "Core & object-oriented Java programming for B.Tech, Degree students & aspiring developers.",
    meta: "Hands-On Labs",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "1.5 – 2 Hrs / Day",
    eligibility: "Inter / Degree / B.Tech / MCA",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Write clean, platform-independent Java programs using JDK tools",
      "Architect object-oriented applications with interfaces and inheritance",
      "Handle runtime errors cleanly and build multi-threaded tasks",
      "Work effectively with Java Collections Framework (List, Set, Map)"
    ],
    syllabus: [
      {
        topic: "Core Java Basics",
        subtopics: ["JDK, JRE, JVM Architecture", "Data Types, Control Flow & Loops", "Arrays, Strings & Methods"]
      },
      {
        topic: "Object-Oriented Java",
        subtopics: ["Classes, Objects & Constructors", "Inheritance, Interfaces & Packages", "Polymorphism & Abstraction"]
      },
      {
        topic: "Exception Handling & Collections",
        subtopics: ["Try-Catch-Finally & Custom Exceptions", "Multithreading Basics", "List, Set & Map Collections"]
      }
    ]
  },
  {
    id: "python",
    category: "software",
    categoryLabel: "Software",
    icon: "🐍",
    title: "Python",
    teTitle: "పైథాన్",
    desc: "Modern Python programming covering syntax, data structures, problem solving & automation.",
    meta: "High Demand",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "1.5 – 2 Hrs / Day",
    eligibility: "School / Inter / Degree / B.Tech",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Write clean, readable Python scripts from scratch",
      "Manipulate Lists, Tuples, Dictionaries, Sets, and CSV files",
      "Build modular object-oriented code with exception safety",
      "Complete practical mini-projects for academic and job portfolios"
    ],
    syllabus: [
      {
        topic: "Python Syntax & Control Flow",
        subtopics: ["Variables, Operators & Input/Output", "Conditionals & Loops", "Functions, Lambda & Modules"]
      },
      {
        topic: "Core Data Structures",
        subtopics: ["Lists, Tuples & Slicing", "Dictionaries & Sets", "String Manipulation & Comprehensions"]
      },
      {
        topic: "OOP, Files & Mini Projects",
        subtopics: ["File Reading/Writing & CSV", "Classes, Objects & Error Handling", "Practical Problem Solving & Scripts"]
      }
    ]
  },
  {
    id: "tally",
    category: "software",
    categoryLabel: "Software",
    icon: "🧾",
    title: "Tally",
    teTitle: "ట్యాలీ (అకౌంటింగ్)",
    desc: "Practical computerized accounting, GST billing, inventory & business ledger workflows.",
    meta: "Commerce Track",
    minDuration: "3 Months",
    maxDuration: "4 Months",
    dailySchedule: "1.5 Hrs / Day (Accounting Lab)",
    eligibility: "10th / Inter (CEC/MEC) / B.Com / Business Owners",
    certification: "ISO 9001:2015 Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Create company books, ledgers, and accounting groups accurately",
      "Record Payment, Receipt, Contra, Sales, and Purchase vouchers",
      "Generate GST-compliant invoices (CGST, SGST, IGST) and stock reports",
      "Prepare Trial Balance, Profit & Loss, and Balance Sheet statements"
    ],
    syllabus: [
      {
        topic: "Accounting Basics & Company Setup",
        subtopics: ["Golden Rules of Accounting", "Company Creation & Alterations", "Groups & Ledger Creation"]
      },
      {
        topic: "Vouchers & Inventory Management",
        subtopics: ["Payment, Receipt, Contra & Journal", "Sales & Purchase Vouchers", "Stock Groups, Units & Godowns"]
      },
      {
        topic: "GST Billing & Financial Reports",
        subtopics: ["CGST, SGST & IGST Configuration", "GST Tax Invoices & E-Way Basics", "Trial Balance, P&L & Balance Sheet"]
      }
    ]
  },
  {
    id: "dch",
    category: "hardware",
    categoryLabel: "Hardware",
    icon: "🔧",
    title: "Diploma in Computer Hardware",
    teTitle: "డిప్లొమా ఇన్ కంప్యూటర్ హార్డ్‌వేర్",
    desc: "PC assembly, motherboard diagnostics, OS installation & peripheral troubleshooting.",
    meta: "ISO Diploma",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 Hrs / Day (Hands-On Lab)",
    eligibility: "10th / Inter / ITI / Diploma",
    certification: "ISO 9001:2015 Diploma",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Identify internal PC components, power supplies, and motherboard slots",
      "Assemble and configure desktop PCs and BIOS/UEFI settings",
      "Install Windows operating systems, device drivers, and antivirus tools",
      "Diagnose hardware boot errors, beep codes, and peripheral faults"
    ],
    syllabus: [
      {
        topic: "PC Components & Architecture",
        subtopics: ["SMPS, Motherboard & Chipsets", "Processors, RAM & Storage Drives", "Ports, Cables & Expansion Cards"]
      },
      {
        topic: "PC Assembling & BIOS Setup",
        subtopics: ["Complete Desktop Assembly", "BIOS / UEFI Configuration", "Boot Order & Partitioning"]
      },
      {
        topic: "OS Installation & Troubleshooting",
        subtopics: ["Windows Installation & Drivers", "Antivirus & Data Backup", "Beep Codes & Fault Diagnosis"]
      }
    ]
  },
  {
    id: "dcn",
    category: "hardware",
    categoryLabel: "Hardware",
    icon: "🌐",
    title: "Diploma in Computer Networking",
    teTitle: "డిప్లొమా ఇన్ కంప్యూటర్ నెట్‌వర్కింగ్",
    desc: "LAN/WAN setup, routers, switching, IP addressing, cabling & network security essentials.",
    meta: "Live Lab",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 Hrs / Day (Networking Lab)",
    eligibility: "10th / Inter / Diploma / Hardware Students",
    certification: "ISO 9001:2015 Diploma",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Design LAN topologies and crimp RJ45 Ethernet cables cleanly",
      "Configure IPv4 addressing, subnet masks, DHCP, and DNS",
      "Set up switches, Wi-Fi routers, and shared office printers/files",
      "Troubleshoot connectivity using command-line tools and firewall rules"
    ],
    syllabus: [
      {
        topic: "Networking Fundamentals",
        subtopics: ["LAN, MAN, WAN & Topologies", "OSI & TCP/IP Reference Models", "Straight & Crossover RJ45 Crimping"]
      },
      {
        topic: "IP Addressing & Routing",
        subtopics: ["IPv4 Classes & Subnetting", "DHCP, DNS & Gateway Setup", "Wi-Fi Router & Switch Config"]
      },
      {
        topic: "Network Sharing & Security",
        subtopics: ["File & Printer Sharing in LAN", "Remote Desktop & Diagnostics (ping, ipconfig)", "Firewall & Network Security Basics"]
      }
    ]
  },
  {
    id: "adch",
    category: "hardware",
    categoryLabel: "Hardware",
    icon: "🖥️",
    title: "Advanced Diploma in Computer Hardware",
    teTitle: "అడ్వాన్స్‌డ్ డిప్లొమా ఇన్ హార్డ్‌వేర్",
    desc: "Comprehensive hardware engineering, laptop servicing & enterprise maintenance.",
    meta: "Career Track",
    minDuration: "4 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 Hrs / Day (Workshop Practicum)",
    eligibility: "10th / Inter / ITI / DCH Holders",
    certification: "ISO 9001:2015 Advanced Diploma",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Test motherboard power rails and components using a digital multimeter",
      "Disassemble, upgrade, and repair laptops (RAM, SSD, screen, battery)",
      "Service printers, scanners, and recover lost data or crashed OS installs",
      "Prepare for independent computer service center careers or IT support roles"
    ],
    syllabus: [
      {
        topic: "Advanced Motherboard & Chip Diagnostics",
        subtopics: ["Multimeter Testing & Power Rails", "Capacitor, MOSFET & IC Identification", "POST Diagnostics & Board Repair"]
      },
      {
        topic: "Laptop & Peripheral Servicing",
        subtopics: ["Laptop Disassembly & Reassembly", "RAM, SSD, Battery & Screen Replacement", "Printer & Scanner Maintenance"]
      },
      {
        topic: "System Recovery & Lab Practicum",
        subtopics: ["Data Recovery Tools & Cloning", "OS Crash Repair & Registry Fixes", "Workshop Customer Handling"]
      }
    ]
  },
  {
    id: "navodaya-sainik",
    category: "academy",
    categoryLabel: "Entrance",
    icon: "🎯",
    title: "Navodaya, Sainik, Gurukula & R.M.S",
    teTitle: "నవోదయ • సైనిక్ • గురుకుల • R.M.S",
    desc: "Targeted entrance coaching for JNVST Navodaya, AISSEE Sainik Schools, Gurukula & Rashtriya Military Schools (R.M.S) admissions.",
    meta: "Weekly Mock Tests",
    minDuration: "4 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 – 3 Hrs / Day + Sunday Tests",
    eligibility: "Classes 3rd to 8th Aspirants",
    certification: "NICE Academy Merit Tracking",
    campus: "#1-124-2, Sri Sugureswara Complex, Aspari Main Road, Adoni",
    outcomes: [
      "Build rapid visual reasoning, intelligence, and mental ability accuracy",
      "Master arithmetic word problems, fractions, percentages & mensuration",
      "Practice Sainik & R.M.S CET English, General Knowledge & OMR speed",
      "Benchmark progress weekly through Sunday Talent & Mock Tests"
    ],
    syllabus: [
      {
        topic: "Mental Ability, Intelligence & Reasoning",
        subtopics: ["Odd Man Out & Figure Matching", "Pattern Completion, Analogy & Series", "Mirror Images, Paper Folding & Embedded Figures"]
      },
      {
        topic: "Arithmetic & Quantitative Aptitude",
        subtopics: ["Number System, LCM & HCF", "Fractions, Decimals, Ratio & Percentages", "Profit/Loss, Simple Interest & Mensuration"]
      },
      {
        topic: "Language, GK, R.M.S CET & OMR Practice",
        subtopics: ["Reading Comprehension & English Grammar", "Sainik & R.M.S General Knowledge & Science", "Weekly OMR Timed Mock Tests & Interview Prep"]
      }
    ]
  },
  {
    id: "nmms-scholarship",
    category: "academy",
    categoryLabel: "Scholarship",
    tagVariant: "scholarship",
    icon: "🏅",
    title: "NMMS Scholarship Coaching",
    teTitle: "ఎన్.ఎం.ఎం.ఎస్ (NMMS) స్కాలర్‌షిప్ కోచింగ్",
    desc: "Targeted preparation for the National Means-cum-Merit Scholarship (NMMS) MAT & SAT examinations.",
    meta: "Scholarship Exam",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 Hrs / Day + Practice Papers",
    eligibility: "Class 8th Students",
    certification: "NICE Academy Scholarship Prep",
    campus: "#1-124-2, Sri Sugureswara Complex, Aspari Main Road, Adoni",
    outcomes: [
      "Score high in Mental Ability Test (MAT) pattern recognition, series & logic",
      "Master Scholastic Aptitude Test (SAT) Class 7 & 8 Maths, Science & Social",
      "Solve past NMMS state scholarship question papers within strict time limits",
      "Improve speed and OMR accuracy to qualify for the NMMS merit scholarship"
    ],
    syllabus: [
      {
        topic: "MAT (Mental Ability Test)",
        subtopics: ["Verbal & Non-Verbal Reasoning", "Number, Letter & Figure Series", "Analogy, Venn Diagrams & Coding-Decoding"]
      },
      {
        topic: "SAT (Scholastic Aptitude Test)",
        subtopics: ["Class 7 & 8 Mathematics Concepts", "Physics, Chemistry & Biology Basics", "History, Geography & Civics Revision"]
      },
      {
        topic: "NMMS Scholarship Mock Drills",
        subtopics: ["Previous Years NMMS Papers", "OMR Sheet Filling & Time Strategy", "Weekly Doubt Resolution & Progress Check"]
      }
    ]
  },
  {
    id: "maths-science-foundation",
    category: "academy",
    categoryLabel: "Foundation",
    icon: "📐",
    title: "Maths, Science & Foundation Classes",
    teTitle: "మ్యాథ్స్ • సైన్స్ • ఫౌండేషన్ క్లాసెస్",
    desc: "Conceptual mastery in Mathematics, Physics & Chemistry with IIT-level foundation.",
    meta: "Classes 1 to 10",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "1.5 – 2 Hrs / Day",
    eligibility: "Classes 1st to 10th (State & CBSE)",
    certification: "NICE Academy Foundation Track",
    campus: "#1-124-2, Sri Sugureswara Complex, Aspari Main Road, Adoni",
    outcomes: [
      "Develop rock-solid fundamentals in Algebra, Geometry & Speed Maths",
      "Understand Physics & Chemistry concepts beyond rote memorization",
      "Bridge school syllabus with IIT-JEE / NEET foundation thinking",
      "Improve exam confidence through Sunday Talent Test participation"
    ],
    syllabus: [
      {
        topic: "Mathematics Foundation",
        subtopics: ["Algebra, Equations & Polynomials", "Geometry, Trigonometry & Mensuration", "Speed Maths & Olympiad Problems"]
      },
      {
        topic: "Physics & Chemistry Foundation",
        subtopics: ["Motion, Force, Light & Electricity", "Atomic Structure & Periodic Table", "Chemical Equations & Acids-Bases"]
      },
      {
        topic: "IIT / NEET Early Readiness",
        subtopics: ["Concept-to-Application Worksheets", "Weekly Sunday Talent Test Prep", "Doubt Clearing & Progress Tracking"]
      }
    ]
  },
  {
    id: "school-tuitions",
    category: "academy",
    categoryLabel: "Academy",
    icon: "📖",
    title: "Daily Academic Tuitions",
    teTitle: "ట్యూషన్స్ (అన్ని తరగతులు)",
    desc: "Guided homework support, concept revision & personal attention in a disciplined setting.",
    meta: "Flexible Batches",
    minDuration: "3 Months",
    maxDuration: "6 Months",
    dailySchedule: "2 Hrs / Day (Morning / Evening)",
    eligibility: "Classes 1st to 10th",
    certification: "Monthly Progress Reports",
    campus: "#1-124-2, Sri Sugureswara Complex, Aspari Main Road, Adoni",
    outcomes: [
      "Complete daily school homework accurately under faculty supervision",
      "Clarify tough Maths, Science, English & Social concepts daily",
      "Improve handwriting, neatness, and unit-test presentation",
      "Study safely in a CCTV-monitored Study Hall environment"
    ],
    syllabus: [
      {
        topic: "Daily School Subject Support",
        subtopics: ["Maths, Science, English & Social", "Daily Homework Completion", "Handwriting & Neat Presentation"]
      },
      {
        topic: "Weekly Revision & Unit Tests",
        subtopics: ["Chapter-wise Short & Long Answers", "Slip Tests & Parent Feedback", "Pre-Exam Revision Schedules"]
      }
    ]
  },
  {
    id: "spoken-english",
    category: "skills",
    categoryLabel: "Soft Skills",
    icon: "🗣️",
    title: "Spoken English",
    teTitle: "స్పోకన్ ఇంగ్లీష్",
    desc: "Fluency building, grammar confidence, vocabulary & real-world communication skills.",
    meta: "Interactive",
    minDuration: "2 Months",
    maxDuration: "3 Months",
    dailySchedule: "1 – 1.5 Hrs / Day",
    eligibility: "Students, Graduates & Job Seekers",
    certification: "NICE Communication Certificate",
    campus: "Both Adoni Campuses (Aspari Road)",
    outcomes: [
      "Speak English naturally without hesitation in daily conversations",
      "Eliminate common tense, preposition, and sentence framing errors",
      "Expand practical vocabulary, idioms, and clear pronunciation",
      "Handle interviews, group discussions, and stage presentations confidently"
    ],
    syllabus: [
      {
        topic: "Functional Grammar & Sentence Building",
        subtopics: ["Parts of Speech & Tenses Mastery", "Question Framing & Prepositions", "Common Error Correction"]
      },
      {
        topic: "Vocabulary & Daily Conversations",
        subtopics: ["Everyday Phrases & Idioms", "Pronunciation & Listening Practice", "Classroom Role-Plays & Dialogues"]
      },
      {
        topic: "Stage Confidence & Interview Skills",
        subtopics: ["Self-Introduction & Group Discussion", "Public Speaking Activities", "Email & Professional Etiquette"]
      }
    ]
  },
  {
    id: "computer-funda-kids",
    category: "skills",
    categoryLabel: "For Kids",
    icon: "🚀",
    title: "Computer Funda (For Kids)",
    teTitle: "కంప్యూటర్ ఫండా (చిన్నారులకు)",
    desc: "Fun, child-friendly computer literacy designed to spark early tech curiosity.",
    meta: "Kids Program",
    minDuration: "2 Months",
    maxDuration: "3 Months",
    dailySchedule: "1 Hr / Day (Evening / Weekend)",
    eligibility: "School Kids (Classes 1st to 6th)",
    certification: "NICE Kids Tech Certificate",
    campus: "#1-4/23, Ramayya Complex, Aspari Road, Adoni",
    outcomes: [
      "Learn computer parts, safe posture, and responsible screen habits",
      "Develop keyboard familiarity and smooth mouse control",
      "Create colorful posters in MS Paint and stories in WordPad",
      "Build joyful curiosity toward technology and digital learning"
    ],
    syllabus: [
      {
        topic: "Know Your Computer",
        subtopics: ["Monitor, Keyboard, Mouse & CPU", "Good Computer Habits & Posture", "Fun Typing & Mouse Control Games"]
      },
      {
        topic: "Creative Drawing & Simple Typing",
        subtopics: ["MS Paint Shapes, Colors & Posters", "Writing Stories in WordPad", "Simple Slides in PowerPoint"]
      }
    ]
  },
  {
    id: "special-tuitions",
    category: "skills",
    categoryLabel: "Special Tuitions",
    icon: "⚡",
    title: "Special Tuitions (Failed Subjects)",
    teTitle: "స్పెషల్ ట్యూషన్స్: SSC, Inter, Diploma, B.Tech",
    desc: "Dedicated backlog clearance coaching for SSC, Intermediate, Diploma & B.Tech subjects.",
    meta: "Focused Prep",
    minDuration: "1 Month (Crash)",
    maxDuration: "3 Months",
    dailySchedule: "2 Hrs / Day (Personal Attention)",
    eligibility: "SSC / Inter / Diploma / B.Tech Students",
    certification: "Exam-Focused Backlog Clearance",
    campus: "#1-124-2, Sri Sugureswara Complex, Aspari Main Road, Adoni",
    outcomes: [
      "Rebuild core fundamentals in tough backlog subjects step-by-step",
      "Practice high-weightage exam questions and blueprint patterns",
      "Solve past supplementary papers under timed mentor review",
      "Clear SSC, Inter, Diploma, or B.Tech backlogs with confidence"
    ],
    syllabus: [
      {
        topic: "SSC & Intermediate Backlog Subjects",
        subtopics: ["Maths (1A, 1B, 2A, 2B) & Physics", "Chemistry, English & Accountancy", "Important Questions & Blueprint Strategy"]
      },
      {
        topic: "Diploma & B.Tech Core Subjects",
        subtopics: ["Engineering Maths (M1, M2, M3)", "C, C++, Java & Data Structures", "Electronics, Circuits & Core Labs"]
      },
      {
        topic: "Exam Pass Guarantee Plan",
        subtopics: ["One-on-One Doubt Resolution", "Previous Supplementary Paper Solving", "Mock Tests Before Final Exams"]
      }
    ]
  }
];
