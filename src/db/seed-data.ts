/* Seed content for QuestionVault, ScholarshipHub, OpenLearn and ClassReplay. */

export type SeedQuestion = {
  institution: string;
  institutionType: "school" | "college" | "university";
  department: string;
  subject: string;
  year: number;
  paperTitle: string;
  questionText: string;
  questionType: "mcq" | "short" | "long";
  options?: string[];
  answerIndex?: number;
  marks: number;
  difficulty: "easy" | "medium" | "hard";
  isImportant: boolean;
  tags: string[];
  downloads: number;
};

export const SEED_QUESTIONS: SeedQuestion[] = [
  {
    institution: "Dhaka University", institutionType: "university", department: "Physics", subject: "Physics 1101",
    year: 2024, paperTitle: "Physics 1101 — Final Exam", questionType: "mcq",
    questionText: "A 2 Ω and a 6 Ω resistor are connected in parallel across a 12 V supply. The total current drawn from the supply is:",
    options: ["1.5 A", "2 A", "8 A", "0.75 A"], answerIndex: 2, marks: 1, difficulty: "easy",
    isImportant: true, tags: ["circuits", "ohm's law"], downloads: 1840,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Physics", subject: "Physics 1101",
    year: 2024, paperTitle: "Physics 1101 — Final Exam", questionType: "short",
    questionText: "Derive the expression for the period of a simple pendulum and state the condition under which it is valid.",
    marks: 5, difficulty: "medium", isImportant: true, tags: ["SHM", "pendulum"], downloads: 1320,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Chemistry", subject: "Chemistry 1201",
    year: 2023, paperTitle: "Chemistry 1201 — Final Exam", questionType: "mcq",
    questionText: "At the equivalence point of a strong acid–strong base titration, the pH of the solution is:",
    options: ["Less than 7", "Exactly 7", "Greater than 7", "Zero"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: true, tags: ["titration", "acid-base"], downloads: 2210,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Chemistry", subject: "Chemistry 1201",
    year: 2023, paperTitle: "Chemistry 1201 — Final Exam", questionType: "short",
    questionText: "25.0 mL of an unknown HCl solution required 24.6 mL of 0.100 M NaOH for neutralisation. Calculate the concentration of the acid.",
    marks: 5, difficulty: "medium", isImportant: true, tags: ["titration", "calculation"], downloads: 1755,
  },
  {
    institution: "BUET", institutionType: "university", department: "Electrical & Electronic Engineering", subject: "EEE 1101",
    year: 2024, paperTitle: "EEE 1101 — Mid Term", questionType: "mcq",
    questionText: "Kirchhoff's current law is a direct consequence of the conservation of:",
    options: ["Energy", "Charge", "Momentum", "Mass"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: true, tags: ["kirchhoff", "circuits"], downloads: 1980,
  },
  {
    institution: "BUET", institutionType: "university", department: "Electrical & Electronic Engineering", subject: "EEE 1101",
    year: 2024, paperTitle: "EEE 1101 — Mid Term", questionType: "long",
    questionText: "A two-loop network contains a 10 V source and three resistors R1 = 4 Ω, R2 = 6 Ω, R3 = 12 Ω. Using Kirchhoff's laws, find all branch currents.",
    marks: 10, difficulty: "hard", isImportant: true, tags: ["kirchhoff", "network"], downloads: 1120,
  },
  {
    institution: "University of Dhaka", institutionType: "university", department: "Botany", subject: "Botany 2101",
    year: 2022, paperTitle: "Botany 2101 — Final Exam", questionType: "short",
    questionText: "Write the balanced equation of photosynthesis and explain the role of chlorophyll.",
    marks: 5, difficulty: "medium", isImportant: true, tags: ["photosynthesis", "plant"], downloads: 990,
  },
  {
    institution: "Jahangirnagar University", institutionType: "university", department: "Physics", subject: "Optics",
    year: 2023, paperTitle: "Optics — Final Exam", questionType: "mcq",
    questionText: "Light travelling from glass (n = 1.5) to air undergoes total internal reflection when the angle of incidence exceeds:",
    options: ["30°", "41.8°", "48.6°", "60°"], answerIndex: 1, marks: 1, difficulty: "medium",
    isImportant: true, tags: ["refraction", "TIR"], downloads: 1440,
  },
  {
    institution: "Notre Dame College", institutionType: "college", department: "Science", subject: "Physics 1st Paper",
    year: 2024, paperTitle: "HSC Physics 1st Paper — Board Exam", questionType: "mcq",
    questionText: "The gradient of a T² versus L graph for a simple pendulum gives:",
    options: ["g", "4π²/g", "2π/√g", "g/4π²"], answerIndex: 1, marks: 1, difficulty: "medium",
    isImportant: true, tags: ["pendulum", "graph"], downloads: 3120,
  },
  {
    institution: "Notre Dame College", institutionType: "college", department: "Science", subject: "Chemistry 1st Paper",
    year: 2024, paperTitle: "HSC Chemistry 1st Paper — Board Exam", questionType: "short",
    questionText: "Why is phenolphthalein unsuitable as an indicator for a weak acid–weak base titration?",
    marks: 3, difficulty: "medium", isImportant: false, tags: ["indicator", "titration"], downloads: 1670,
  },
  {
    institution: "Dhaka College", institutionType: "college", department: "Science", subject: "Physics 2nd Paper",
    year: 2023, paperTitle: "HSC Physics 2nd Paper — Board Exam", questionType: "mcq",
    questionText: "The refractive index of a medium is 1.33. The speed of light in that medium is about:",
    options: ["2.25 × 10⁸ m/s", "3.00 × 10⁸ m/s", "1.50 × 10⁸ m/s", "4.00 × 10⁸ m/s"], answerIndex: 0, marks: 1,
    difficulty: "easy", isImportant: false, tags: ["refraction"], downloads: 2050,
  },
  {
    institution: "Rajshahi College", institutionType: "college", department: "Science", subject: "Chemistry 2nd Paper",
    year: 2023, paperTitle: "HSC Chemistry 2nd Paper — Board Exam", questionType: "short",
    questionText: "Explain, with collision theory, why a 10 °C rise in temperature roughly doubles the rate of a reaction.",
    marks: 5, difficulty: "medium", isImportant: true, tags: ["kinetics", "collision theory"], downloads: 1380,
  },
  {
    institution: "Chittagong College", institutionType: "college", department: "Science", subject: "Biology 1st Paper",
    year: 2022, paperTitle: "HSC Biology 1st Paper — Board Exam", questionType: "mcq",
    questionText: "Which phase of mitosis is characterised by the alignment of chromosomes at the equatorial plate?",
    options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["cell division"], downloads: 1290,
  },
  {
    institution: "Motijheel Ideal School", institutionType: "school", department: "Science", subject: "Physics (Class 10)",
    year: 2024, paperTitle: "Class 10 Physics — Final Exam", questionType: "mcq",
    questionText: "The unit of electrical resistance is:",
    options: ["Ampere", "Volt", "Ohm", "Watt"], answerIndex: 2, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["ohm's law", "units"], downloads: 4210,
  },
  {
    institution: "Motijheel Ideal School", institutionType: "school", department: "Science", subject: "Chemistry (Class 10)",
    year: 2024, paperTitle: "Class 10 Chemistry — Final Exam", questionType: "short",
    questionText: "What is a titration? Write the formula used to find the unknown concentration.",
    marks: 3, difficulty: "easy", isImportant: true, tags: ["titration"], downloads: 2870,
  },
  {
    institution: "Viqarunnisa Noon School", institutionType: "school", department: "Science", subject: "Biology (Class 9)",
    year: 2023, paperTitle: "Class 9 Biology — Final Exam", questionType: "mcq",
    questionText: "The site of photosynthesis in a plant cell is the:",
    options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["photosynthesis"], downloads: 3560,
  },
  {
    institution: "Holy Cross College", institutionType: "college", department: "Science", subject: "Physics 1st Paper",
    year: 2022, paperTitle: "HSC Physics 1st Paper — Board Exam", questionType: "long",
    questionText: "State and prove the work–energy theorem for a particle moving under a constant force.",
    marks: 8, difficulty: "hard", isImportant: true, tags: ["work", "energy"], downloads: 1180,
  },
  {
    institution: "North South University", institutionType: "university", department: "CSE", subject: "CSE 1201",
    year: 2024, paperTitle: "Structured Programming — Final Exam", questionType: "mcq",
    questionText: "How many times does the loop `for (i = 0; i < 10; i += 2)` execute its body?",
    options: ["4", "5", "10", "6"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: true, tags: ["programming", "loops"], downloads: 2450,
  },
  {
    institution: "North South University", institutionType: "university", department: "CSE", subject: "CSE 1201",
    year: 2024, paperTitle: "Structured Programming — Final Exam", questionType: "short",
    questionText: "Write a C program to find the sum of the first n natural numbers using a loop, and explain the time complexity.",
    marks: 6, difficulty: "medium", isImportant: true, tags: ["programming", "complexity"], downloads: 1610,
  },
  {
    institution: "Ahsanullah University", institutionType: "university", department: "EEE", subject: "EEE 2103",
    year: 2023, paperTitle: "Analog Electronics — Final Exam", questionType: "mcq",
    questionText: "The power dissipated in a 5 Ω resistor carrying 2 A is:",
    options: ["10 W", "20 W", "5 W", "40 W"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["power"], downloads: 1330,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Mathematics", subject: "Math 1101",
    year: 2024, paperTitle: "Calculus — Final Exam", questionType: "short",
    questionText: "Find the derivative of f(x) = x² sin x using the product rule.",
    marks: 4, difficulty: "medium", isImportant: true, tags: ["calculus", "derivatives"], downloads: 1490,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Mathematics", subject: "Math 1101",
    year: 2024, paperTitle: "Calculus — Final Exam", questionType: "mcq",
    questionText: "The roots of x² − 5x + 6 = 0 are:",
    options: ["2 and 3", "−2 and −3", "1 and 6", "−1 and −6"], answerIndex: 0, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["algebra", "quadratic"], downloads: 1760,
  },
  {
    institution: "Jahangirnagar University", institutionType: "university", department: "Chemistry", subject: "Physical Chemistry",
    year: 2022, paperTitle: "Physical Chemistry — Final Exam", questionType: "long",
    questionText: "Derive the Arrhenius equation and explain how the activation energy can be obtained from experimental data.",
    marks: 10, difficulty: "hard", isImportant: true, tags: ["kinetics", "arrhenius"], downloads: 870,
  },
  {
    institution: "Rajshahi University", institutionType: "university", department: "Physics", subject: "Thermal Physics",
    year: 2023, paperTitle: "Thermal Physics — Final Exam", questionType: "mcq",
    questionText: "The first law of thermodynamics is a statement of conservation of:",
    options: ["Mass", "Energy", "Momentum", "Charge"], answerIndex: 1, marks: 1, difficulty: "easy",
    isImportant: true, tags: ["thermodynamics"], downloads: 1120,
  },
  {
    institution: "Dhaka Residential Model College", institutionType: "college", department: "Science", subject: "Physics 1st Paper",
    year: 2024, paperTitle: "HSC Physics 1st Paper — Model Test", questionType: "mcq",
    questionText: "Two resistors of 3 Ω and 6 Ω are in series with a 9 V battery. The current is:",
    options: ["1 A", "3 A", "0.5 A", "2 A"], answerIndex: 0, marks: 1, difficulty: "easy",
    isImportant: false, tags: ["circuits"], downloads: 2240,
  },
  {
    institution: "Ideal School & College", institutionType: "school", department: "Science", subject: "Physics (Class 10)",
    year: 2023, paperTitle: "Class 10 Physics — Half Yearly", questionType: "short",
    questionText: "State Snell's law of refraction and write its mathematical form.",
    marks: 3, difficulty: "easy", isImportant: true, tags: ["refraction", "snell"], downloads: 1980,
  },
  {
    institution: "East West University", institutionType: "university", department: "CSE", subject: "CSE 2105",
    year: 2023, paperTitle: "Data Structures — Final Exam", questionType: "mcq",
    questionText: "The average time complexity of binary search on a sorted array of n elements is:",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answerIndex: 1, marks: 1, difficulty: "medium",
    isImportant: true, tags: ["algorithms"], downloads: 1520,
  },
  {
    institution: "Dhaka University", institutionType: "university", department: "Chemistry", subject: "Organic Chemistry",
    year: 2024, paperTitle: "Organic Chemistry — Final Exam", questionType: "short",
    questionText: "Explain the difference between ionic and covalent bonding with one example of each.",
    marks: 5, difficulty: "medium", isImportant: false, tags: ["bonding"], downloads: 1050,
  },
  {
    institution: "Chittagong University", institutionType: "university", department: "Physics", subject: "Electronics",
    year: 2022, paperTitle: "Electronics — Final Exam", questionType: "mcq",
    questionText: "In a parallel combination, the equivalent resistance is always:",
    options: ["Greater than the largest resistor", "Less than the smallest resistor", "Equal to the sum", "Zero"],
    answerIndex: 1, marks: 1, difficulty: "easy", isImportant: true, tags: ["circuits", "parallel"], downloads: 1310,
  },
];

export const SEED_SCHOLARSHIPS = [
  {
    title: "Bangladesh Government Merit Scholarship (HSC)", provider: "Ministry of Education, Bangladesh",
    scope: "national", country: "Bangladesh", level: "college", subjectArea: "all",
    amount: "৳ 12,000 / year + tuition waiver", deadline: "2026-09-30",
    eligibility: "HSC students with GPA 5.00 and family income below ৳ 25,000 per month.",
    documents: ["National ID / birth certificate", "HSC marksheet", "Income certificate", "Passport photo"],
    link: "https://moedu.gov.bd", verified: true,
    summary: "Government merit award for outstanding HSC results, renewable each year subject to attendance.",
  },
  {
    title: "University of Dhaka Vice-Chancellor's Gold Medal", provider: "University of Dhaka",
    scope: "national", country: "Bangladesh", level: "university", subjectArea: "all",
    amount: "Full tuition waiver + ৳ 20,000 stipend", deadline: "2026-11-15",
    eligibility: "Final-year undergraduate with CGPA 3.90 or above and no disciplinary record.",
    documents: ["Transcript", "Thesis abstract", "Two recommendation letters"],
    link: "https://du.ac.bd", verified: true,
    summary: "Highest academic honour for graduating students at the University of Dhaka.",
  },
  {
    title: "BUET Dean's List Scholarship", provider: "Bangladesh University of Engineering & Technology",
    scope: "national", country: "Bangladesh", level: "university", subjectArea: "engineering",
    amount: "৳ 15,000 per semester", deadline: "2026-08-20",
    eligibility: "Engineering students with a semester GPA of 3.75 or above.",
    documents: ["Semester result card", "Student ID"],
    link: "https://www.buet.ac.bd", verified: true,
    summary: "Semester-based scholarship for high-performing engineering undergraduates.",
  },
  {
    title: "Chevening Scholarship", provider: "UK Government (FCDO)",
    scope: "international", country: "United Kingdom", level: "university", subjectArea: "all",
    amount: "Full tuition + monthly living stipend + flights", deadline: "2026-11-05",
    eligibility: "Bachelor's degree, two years of work experience, English proficiency, and a plan to return home after study.",
    documents: ["CV", "Four essays", "Two references", "Degree certificates", "IELTS/TOEFL"],
    link: "https://www.chevening.org", verified: true,
    summary: "Fully funded one-year master's degree in the UK for future leaders.",
  },
  {
    title: "DAAD EPOS Development-Related Postgraduate Course", provider: "German Academic Exchange Service",
    scope: "international", country: "Germany", level: "university", subjectArea: "engineering",
    amount: "€ 934 / month + travel + insurance", deadline: "2026-10-31",
    eligibility: "Two years of professional experience and a bachelor's degree in a development-related field.",
    documents: ["CV (Europass)", "Motivation letter", "Recommendation letter", "Certified transcripts"],
    link: "https://www2.daad.de", verified: true,
    summary: "Scholarship for postgraduate courses in Germany for professionals from developing countries.",
  },
  {
    title: "Australia Awards Scholarship", provider: "Australian Government",
    scope: "international", country: "Australia", level: "university", subjectArea: "all",
    amount: "Full tuition + living + health cover", deadline: "2026-09-15",
    eligibility: "Minimum 3 years of work experience, employer endorsement, and English proficiency.",
    documents: ["Employer endorsement", "Academic transcripts", "English test", "Development plan"],
    link: "https://www.dfat.gov.au/people-to-people/australia-awards", verified: true,
    summary: "Long-term development scholarship for study in Australian universities.",
  },
  {
    title: "Swedish Institute Scholarship for Global Professionals", provider: "Swedish Institute",
    scope: "international", country: "Sweden", level: "university", subjectArea: "all",
    amount: "SEK 12,000 / month + insurance + travel", deadline: "2026-10-15",
    eligibility: "Work experience, leadership experience, and admission to a Swedish master's programme.",
    documents: ["CV", "Motivation letter", "Two references", "Admission letter"],
    link: "https://si.se/en/apply/scholarships", verified: true,
    summary: "Covers tuition and living costs for master's studies in Sweden.",
  },
  {
    title: "JSTABE Japan-Asia Youth Exchange Scholarship", provider: "JSTABE Foundation",
    scope: "international", country: "Japan", level: "college", subjectArea: "science",
    amount: "Full tuition + ৳ 30,000 monthly allowance", deadline: "2026-07-31",
    eligibility: "College students in science streams with a strong academic record and English communication skills.",
    documents: ["School transcript", "Recommendation from principal", "Personal statement"],
    link: "https://jstabe.or.jp", verified: true,
    summary: "Exchange scholarship for Asian college students studying science in Japan.",
  },
  {
    title: "BRAC University Need-Based Financial Aid", provider: "BRAC University",
    scope: "national", country: "Bangladesh", level: "university", subjectArea: "all",
    amount: "Up to 100% tuition waiver", deadline: "2026-08-01",
    eligibility: "Admitted undergraduate with documented financial need and a minimum CGPA of 3.00.",
    documents: ["Admission letter", "Income certificate", "Bank statement", "Academic transcript"],
    link: "https://www.bracu.ac.bd", verified: true,
    summary: "Need-based aid that can cover full tuition for eligible students.",
  },
  {
    title: "Google Generation Scholarship (Asia Pacific)", provider: "Google",
    scope: "international", country: "Global", level: "university", subjectArea: "programming",
    amount: "USD 1,000 + Google mentorship", deadline: "2026-12-01",
    eligibility: "Second-year or above computer science student with a strong academic record.",
    documents: ["CV", "Transcript", "Short essay", "Reference letter"],
    link: "https://buildyourfuture.withgoogle.com/scholarships", verified: true,
    summary: "Award for students from underrepresented groups pursuing computer science.",
  },
  {
    title: "Prime Minister's Education Assistance Trust", provider: "Government of Bangladesh",
    scope: "national", country: "Bangladesh", level: "school", subjectArea: "all",
    amount: "৳ 5,000 one-time + monthly support", deadline: "2026-06-30",
    eligibility: "Students from low-income families studying in class 6–12 with good attendance.",
    documents: ["School certificate", "Income certificate", "Bank account details"],
    link: "https://pmeat.gov.bd", verified: true,
    summary: "Direct financial support for school students from disadvantaged families.",
  },
  {
    title: "Fulbright Foreign Student Program", provider: "US Department of State",
    scope: "international", country: "United States", level: "university", subjectArea: "all",
    amount: "Full tuition + living + travel + health", deadline: "2026-09-01",
    eligibility: "Bachelor's degree, strong academic record, English proficiency, and a clear study plan.",
    documents: ["Academic transcripts", "Three references", "Personal statement", "Study objective"],
    link: "https://foreign.fulbrightonline.org", verified: true,
    summary: "Fully funded graduate study in the United States for international students.",
  },
];

export type SeedCourse = {
  slug: string; title: string; category: string; subject: string; level: string;
  description: string; instructor: string; durationMinutes: number; accent: string; tags: string[];
  lessons: {
    title: string; summary: string; keyPoints: string[]; durationMinutes: number;
    quiz: { question: string; options: string[]; answerIndex: number; explanation: string }[];
  }[];
};

export const SEED_COURSES: SeedCourse[] = [
  {
    slug: "circuits-basics", title: "Circuits & Ohm's Law from Zero", category: "university", subject: "Electronics",
    level: "Beginner", description: "Build confidence with voltage, current, resistance and Kirchhoff's laws using virtual circuits.",
    instructor: "Dr. Nusrat Jahan", durationMinutes: 145, accent: "cyan", tags: ["electronics", "circuits"],
    lessons: [
      {
        title: "Voltage, current and resistance", durationMinutes: 18,
        summary: "What each quantity means, its unit, and how a multimeter reads it.",
        keyPoints: ["Voltage is the push (volt)", "Current is the flow (ampere)", "Resistance opposes the flow (ohm)"],
        quiz: [
          { question: "Which quantity is measured in amperes?", options: ["Voltage", "Current", "Resistance", "Power"], answerIndex: 1, explanation: "Current is the rate of charge flow, measured in amperes." },
          { question: "Ohm's law states that:", options: ["V = I/R", "V = IR", "I = VR", "R = VI"], answerIndex: 1, explanation: "V = IR relates voltage, current and resistance." },
        ],
      },
      {
        title: "Series and parallel networks", durationMinutes: 22,
        summary: "How to combine resistors and why parallel resistance is always smaller.",
        keyPoints: ["Series: same current, voltages add", "Parallel: same voltage, currents add", "R_parallel < smallest resistor"],
        quiz: [
          { question: "Two 6 Ω resistors in parallel give:", options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"], answerIndex: 2, explanation: "R = (6×6)/(6+6) = 3 Ω." },
        ],
      },
      {
        title: "Kirchhoff's laws in practice", durationMinutes: 25,
        summary: "Apply KCL and KVL to solve a two-loop network.",
        keyPoints: ["KCL: charge is conserved at a node", "KVL: energy is conserved around a loop", "Write one equation per loop"],
        quiz: [
          { question: "KCL is based on conservation of:", options: ["Energy", "Charge", "Mass", "Momentum"], answerIndex: 1, explanation: "Charge cannot accumulate at a junction." },
        ],
      },
      {
        title: "Power, energy and safety", durationMinutes: 20,
        summary: "Compute power dissipation and choose safe component ratings.",
        keyPoints: ["P = VI = I²R", "Resistors are rated in watts", "Never exceed the rating"],
        quiz: [
          { question: "A 10 Ω resistor carries 0.5 A. Power dissipated is:", options: ["2.5 W", "5 W", "10 W", "20 W"], answerIndex: 0, explanation: "P = I²R = 0.25 × 10 = 2.5 W." },
        ],
      },
    ],
  },
  {
    slug: "organic-chemistry-starter", title: "Organic Chemistry Starter", category: "college", subject: "Chemistry",
    level: "Beginner", description: "Bonding, functional groups and reaction mechanisms explained with simple analogies.",
    instructor: "Md. Rafiqul Islam", durationMinutes: 160, accent: "emerald", tags: ["chemistry", "organic"],
    lessons: [
      {
        title: "Why carbon is special", durationMinutes: 20,
        summary: "Tetravalency and catenation make carbon the backbone of life.",
        keyPoints: ["Carbon forms four bonds", "Catenation allows long chains", "Hybridisation explains geometry"],
        quiz: [{ question: "How many bonds can a carbon atom form?", options: ["2", "3", "4", "6"], answerIndex: 2, explanation: "Carbon is tetravalent." }],
      },
      {
        title: "Ionic vs covalent bonding", durationMinutes: 22,
        summary: "Electron transfer versus electron sharing, with examples.",
        keyPoints: ["Ionic: metal + non-metal", "Covalent: non-metal + non-metal", "Polar covalent has unequal sharing"],
        quiz: [{ question: "NaCl is held together by:", options: ["Covalent bonds", "Ionic bonds", "Hydrogen bonds", "Metallic bonds"], answerIndex: 1, explanation: "Sodium transfers an electron to chlorine." }],
      },
      {
        title: "Functional groups you must know", durationMinutes: 25,
        summary: "Alcohols, aldehydes, ketones, carboxylic acids and amines.",
        keyPoints: ["–OH alcohol", "–CHO aldehyde", "–COOH carboxylic acid", "–NH₂ amine"],
        quiz: [{ question: "The functional group of a carboxylic acid is:", options: ["–OH", "–CHO", "–COOH", "–NH₂"], answerIndex: 2, explanation: "Carboxylic acids contain the –COOH group." }],
      },
    ],
  },
  {
    slug: "physics-mechanics", title: "Mechanics: Forces & Motion", category: "college", subject: "Physics",
    level: "Beginner", description: "Newton's laws, momentum and energy with step-by-step numerical practice.",
    instructor: "Sadia Afrin", durationMinutes: 150, accent: "violet", tags: ["physics", "mechanics"],
    lessons: [
      {
        title: "Newton's three laws", durationMinutes: 20,
        summary: "Inertia, F = ma and action–reaction pairs.",
        keyPoints: ["First law: inertia", "Second law: F = ma", "Third law: equal and opposite"],
        quiz: [{ question: "The SI unit of force is the:", options: ["Joule", "Newton", "Watt", "Pascal"], answerIndex: 1, explanation: "Force is measured in newtons (kg·m/s²)." }],
      },
      {
        title: "Work, energy and power", durationMinutes: 24,
        summary: "The work–energy theorem and conservation of mechanical energy.",
        keyPoints: ["W = Fd cos θ", "KE = ½mv²", "P = W/t"],
        quiz: [{ question: "The work–energy theorem states that work done equals the change in:", options: ["Momentum", "Kinetic energy", "Potential energy", "Power"], answerIndex: 1, explanation: "Net work equals the change in kinetic energy." }],
      },
      {
        title: "Simple harmonic motion", durationMinutes: 26,
        summary: "Springs and pendulums, period and frequency.",
        keyPoints: ["T = 2π√(L/g)", "T² ∝ L", "Amplitude does not affect the period for small angles"],
        quiz: [{ question: "If the length of a pendulum is quadrupled, the period becomes:", options: ["Same", "Double", "Four times", "Half"], answerIndex: 1, explanation: "T ∝ √L, so 4× length gives 2× period." }],
      },
    ],
  },
  {
    slug: "python-for-students", title: "Python for Absolute Beginners", category: "programming", subject: "Programming",
    level: "Beginner", description: "Write your first programs, use loops and functions, and solve small problems.",
    instructor: "Tanvir Ahmed", durationMinutes: 180, accent: "amber", tags: ["programming", "python"],
    lessons: [
      {
        title: "Variables and data types", durationMinutes: 18,
        summary: "Numbers, strings, booleans and how Python stores them.",
        keyPoints: ["int, float, str, bool", "Type conversion", "f-strings for output"],
        quiz: [{ question: "Which type is `True`?", options: ["int", "str", "bool", "float"], answerIndex: 2, explanation: "True and False are boolean values." }],
      },
      {
        title: "Loops and conditions", durationMinutes: 22,
        summary: "for and while loops, if/elif/else branching.",
        keyPoints: ["for loops iterate over sequences", "while loops repeat until a condition fails", "break and continue control flow"],
        quiz: [{ question: "How many times does `for i in range(5)` run?", options: ["4", "5", "6", "Infinite"], answerIndex: 1, explanation: "range(5) yields 0,1,2,3,4 — five values." }],
      },
      {
        title: "Functions and problem solving", durationMinutes: 26,
        summary: "Break big problems into small reusable functions.",
        keyPoints: ["def defines a function", "return sends a value back", "Test with small inputs first"],
        quiz: [{ question: "Which keyword sends a value out of a function?", options: ["print", "return", "yield only", "break"], answerIndex: 1, explanation: "`return` sends a value back to the caller." }],
      },
    ],
  },
  {
    slug: "class-10-science-revision", title: "Class 10 Science Revision", category: "school", subject: "Science",
    level: "Beginner", description: "Board-exam focused revision of physics, chemistry and biology basics.",
    instructor: "Rehana Parvin", durationMinutes: 120, accent: "rose", tags: ["school", "revision"],
    lessons: [
      {
        title: "Light: reflection and refraction", durationMinutes: 20,
        summary: "Mirror formula, lens formula and Snell's law for board exams.",
        keyPoints: ["1/v + 1/u = 1/f", "n = c/v", "Real images are inverted"],
        quiz: [{ question: "The refractive index of water is about:", options: ["1.00", "1.33", "1.50", "2.42"], answerIndex: 1, explanation: "Water has n ≈ 1.33." }],
      },
      {
        title: "Acids, bases and salts", durationMinutes: 18,
        summary: "pH scale, neutralisation and indicators.",
        keyPoints: ["pH < 7 acidic", "pH = 7 neutral", "pH > 7 basic"],
        quiz: [{ question: "The pH of a neutral solution at 25 °C is:", options: ["0", "7", "14", "1"], answerIndex: 1, explanation: "Pure water has pH 7 at 25 °C." }],
      },
      {
        title: "Life processes: photosynthesis", durationMinutes: 20,
        summary: "How plants make food and why chlorophyll matters.",
        keyPoints: ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "Occurs in chloroplasts", "Needs light and chlorophyll"],
        quiz: [{ question: "Photosynthesis takes place in the:", options: ["Mitochondria", "Chloroplast", "Nucleus", "Vacuole"], answerIndex: 1, explanation: "Chloroplasts contain chlorophyll." }],
      },
    ],
  },
  {
    slug: "statistics-for-science", title: "Statistics for Science Students", category: "university", subject: "Statistics",
    level: "Beginner", description: "Mean, median, standard deviation and reading graphs without fear.",
    instructor: "Dr. Imran Hossain", durationMinutes: 130, accent: "sky", tags: ["statistics", "data"],
    lessons: [
      {
        title: "Mean, median and mode", durationMinutes: 18,
        summary: "Three ways to describe the centre of a data set.",
        keyPoints: ["Mean is sensitive to outliers", "Median is the middle value", "Mode is the most frequent"],
        quiz: [{ question: "The median of 2, 5, 9 is:", options: ["2", "5", "9", "5.3"], answerIndex: 1, explanation: "The middle value of the ordered set is 5." }],
      },
      {
        title: "Spread: range and standard deviation", durationMinutes: 22,
        summary: "Why two data sets with the same mean can look very different.",
        keyPoints: ["Range = max − min", "SD measures average spread", "Small SD means consistent data"],
        quiz: [{ question: "A small standard deviation means the data are:", options: ["Very spread out", "Closely clustered", "All negative", "Incorrect"], answerIndex: 1, explanation: "Small SD means values are close to the mean." }],
      },
    ],
  },
];

export const SEED_LECTURES = [
  {
    subject: "Physics", title: "Lecture 7 — Simple Harmonic Motion & Pendulum", lectureDate: "2026-02-11",
    durationMinutes: 58,
    transcript:
      "Today we continue with simple harmonic motion. We start with the definition: a motion is simple harmonic when the restoring force is proportional to the displacement and directed towards the mean position. For a spring, F = −kx, which gives T = 2π√(m/k). For a simple pendulum, the restoring force is −mg sin θ. For small angles sin θ ≈ θ, so the motion becomes simple harmonic and T = 2π√(L/g). Notice that the period does not depend on the mass of the bob. In the lab we measured the period for five different lengths and plotted T² against L. The graph was a straight line through the origin with gradient 4π²/g, which allowed us to calculate g. The main sources of error were the reaction time of the stopwatch and the amplitude being too large. For large amplitudes the period is slightly longer because the small angle approximation fails. Remember to keep the amplitude below fifteen degrees. Next class we will study damped oscillations and resonance.",
    summary: "The lecture defines SHM, derives the pendulum period, and shows how a T²–L graph gives g.",
    keyPoints: [
      "SHM requires a restoring force proportional to displacement",
      "Pendulum period T = 2π√(L/g) is independent of mass",
      "T² against L is a straight line with gradient 4π²/g",
      "Large amplitudes break the small-angle approximation",
    ],
    importantTopics: ["SHM definition", "Pendulum derivation", "T²–L graph", "Sources of error"],
    notes: [
      "Definition: SHM when F ∝ −x.",
      "Spring: T = 2π√(m/k).",
      "Pendulum: T = 2π√(L/g), valid for θ < 15°.",
      "Graph: T² = (4π²/g)L, gradient = 4π²/g.",
      "Error control: time 20 oscillations, use a photogate.",
    ],
    mcqs: [
      { question: "The period of a simple pendulum depends on:", options: ["Mass of bob", "Length and g", "Amplitude only", "Material of string"], answerIndex: 1, explanation: "T = 2π√(L/g) contains only L and g." },
      { question: "The gradient of a T² vs L graph equals:", options: ["g", "4π²/g", "2πg", "g/4π²"], answerIndex: 1, explanation: "From T² = (4π²/g)L." },
    ],
    importantQuestions: [
      "Derive the expression for the period of a simple pendulum.",
      "Why is the amplitude kept small in the pendulum experiment?",
      "How can you determine g from a T²–L graph?",
    ],
    videoScript: [
      { time: "0:00", narration: "Quick recap: SHM means the restoring force is proportional to displacement." },
      { time: "0:45", narration: "For a pendulum the restoring force is −mg sin θ, which becomes −mgθ for small angles." },
      { time: "1:30", narration: "That gives T = 2π√(L/g) — no mass term, which surprises most students." },
      { time: "2:15", narration: "In the lab we plot T² against L; the gradient is 4π²/g." },
      { time: "3:00", narration: "Keep the amplitude under 15° and time 20 oscillations to reduce error." },
    ],
  },
  {
    subject: "Chemistry", title: "Lecture 5 — Acid–Base Titration & pH Curves", lectureDate: "2026-02-09",
    durationMinutes: 52,
    transcript:
      "In this lecture we study acid base titration. The purpose of a titration is to find the unknown concentration of a solution by reacting it with a solution of known concentration. At the equivalence point the number of moles of acid equals the number of moles of base, so C_a V_a = C_b V_b. We use an indicator to detect the end point. Phenolphthalein is colourless in acid and pink in base, with a transition range of pH 8.2 to 10. For a strong acid and strong base the equivalence pH is 7, but for a weak acid the salt hydrolyses and the equivalence pH is above 7. The pH curve is flat at the beginning, rises steeply near the equivalence point and levels off in excess base. In the lab we titrated 25 mL of unknown HCl against 0.1 M NaOH and found the end point at 24.6 mL, giving a concentration of 0.0984 M. The main errors were overshooting the end point and parallax error in reading the burette.",
    summary: "Explains the mole balance at equivalence, indicator choice, and how to read a pH curve.",
    keyPoints: [
      "C_a V_a = C_b V_b at the equivalence point",
      "Phenolphthalein changes colour between pH 8.2 and 10",
      "Weak acid equivalence pH is above 7 due to salt hydrolysis",
      "Read the burette from the bottom of the meniscus",
    ],
    importantTopics: ["Mole balance", "Indicator choice", "pH curve shape", "Error analysis"],
    notes: [
      "Titration finds unknown concentration using a standard solution.",
      "Equivalence: moles acid = moles base.",
      "C_a = C_b V_eq / V_a.",
      "Strong acid + strong base: equivalence pH = 7.",
      "Weak acid: equivalence pH > 7.",
    ],
    mcqs: [
      { question: "At the equivalence point of a strong acid–strong base titration, pH is:", options: ["Below 7", "Exactly 7", "Above 7", "Zero"], answerIndex: 1, explanation: "The salt formed does not hydrolyse, so the solution is neutral." },
      { question: "25 mL of HCl needs 24.6 mL of 0.1 M NaOH. The acid concentration is:", options: ["0.0984 M", "0.100 M", "0.050 M", "0.200 M"], answerIndex: 0, explanation: "C_a = (0.1 × 24.6)/25 = 0.0984 M." },
    ],
    importantQuestions: [
      "Derive C_a V_a = C_b V_b for a monoprotic acid.",
      "Why is phenolphthalein preferred for strong acid–strong base titrations?",
      "Sketch and explain the pH curve of a weak acid–strong base titration.",
    ],
    videoScript: [
      { time: "0:00", narration: "A titration finds an unknown concentration using a standard solution." },
      { time: "0:40", narration: "At equivalence, moles of acid equal moles of base." },
      { time: "1:20", narration: "Phenolphthalein turns pink above pH 8.2 — that is your end point signal." },
      { time: "2:00", narration: "The pH curve is flat, then jumps steeply at equivalence." },
      { time: "2:40", narration: "Read the burette at the bottom of the meniscus to avoid parallax error." },
    ],
  },
  {
    subject: "Electronics", title: "Lecture 4 — Kirchhoff's Laws & Network Analysis", lectureDate: "2026-02-06",
    durationMinutes: 55,
    transcript:
      "Today we solve resistor networks using Kirchhoff's laws. Kirchhoff's current law says that the algebraic sum of currents at a junction is zero, which is a statement of conservation of charge. Kirchhoff's voltage law says that the algebraic sum of potential differences around a closed loop is zero, which follows from the conservation of energy. To solve a two loop network we assign a current to each branch, then write one KCL equation and one KVL equation per independent loop. For example with a ten volt source and resistors of four, six and twelve ohms we obtain two simultaneous equations and solve them by substitution or elimination. We verified the result experimentally and found agreement within three percent, the difference coming from the internal resistance of the meters. Remember that the ammeter is connected in series and the voltmeter in parallel.",
    summary: "Applies KCL and KVL to a two-loop network and compares theory with measurement.",
    keyPoints: [
      "KCL: sum of currents at a node is zero",
      "KVL: sum of voltages around a loop is zero",
      "Assign branch currents, then write loop equations",
      "Meter resistance causes small experimental error",
    ],
    importantTopics: ["KCL", "KVL", "Loop equations", "Experimental error"],
    notes: [
      "KCL: ΣI = 0 at a junction (charge conservation).",
      "KVL: ΣV = 0 around a loop (energy conservation).",
      "Procedure: label currents → KCL at nodes → KVL per loop → solve.",
      "Ammeter in series, voltmeter in parallel.",
    ],
    mcqs: [
      { question: "KCL is a statement of conservation of:", options: ["Energy", "Charge", "Mass", "Momentum"], answerIndex: 1, explanation: "Charge cannot accumulate at a junction." },
      { question: "An ammeter is always connected:", options: ["In parallel", "In series", "Across the supply", "After the switch only"], answerIndex: 1, explanation: "It must carry the full circuit current." },
    ],
    importantQuestions: [
      "State and explain Kirchhoff's current law.",
      "Solve a two-loop network with given resistor values.",
      "Why do measured currents differ slightly from calculated ones?",
    ],
    videoScript: [
      { time: "0:00", narration: "Kirchhoff's laws let us solve any resistor network." },
      { time: "0:40", narration: "KCL comes from charge conservation at a junction." },
      { time: "1:20", narration: "KVL comes from energy conservation around a loop." },
      { time: "2:00", narration: "Label each branch current, then write one equation per loop." },
      { time: "2:40", narration: "Meters have resistance, so expect a few percent of error." },
    ],
  },
  {
    subject: "Mathematics", title: "Lecture 9 — Quadratic Equations & Graphs", lectureDate: "2026-02-04",
    durationMinutes: 48,
    transcript:
      "Today we solve quadratic equations and connect them to graphs. A quadratic equation has the form ax squared plus bx plus c equals zero. We can solve it by factorisation, by completing the square, or by using the quadratic formula x equals minus b plus or minus root b squared minus four a c, all divided by two a. The expression b squared minus four a c is called the discriminant. If the discriminant is positive there are two real roots, if it is zero there is one repeated root, and if it is negative there are no real roots. The graph of a quadratic is a parabola. If a is positive the parabola opens upwards and the vertex is a minimum, if a is negative it opens downwards and the vertex is a maximum. The axis of symmetry is x equals minus b over two a. We practised sketching parabolas and finding the vertex from the completed square form.",
    summary: "Covers three solution methods, the discriminant, and sketching parabolas.",
    keyPoints: [
      "Quadratic formula: x = (−b ± √(b²−4ac)) / 2a",
      "Discriminant decides the number of real roots",
      "Parabola opens upward when a > 0",
      "Axis of symmetry: x = −b/2a",
    ],
    importantTopics: ["Quadratic formula", "Discriminant", "Vertex", "Graph sketching"],
    notes: [
      "Standard form: ax² + bx + c = 0, a ≠ 0.",
      "Factorise → complete the square → formula.",
      "D = b² − 4ac: >0 two roots, =0 one root, <0 no real roots.",
      "Vertex at x = −b/2a.",
    ],
    mcqs: [
      { question: "The roots of x² − 5x + 6 = 0 are:", options: ["2 and 3", "−2 and −3", "1 and 6", "−1 and −6"], answerIndex: 0, explanation: "(x−2)(x−3)=0." },
      { question: "If the discriminant is negative, the equation has:", options: ["Two real roots", "One real root", "No real roots", "Infinite roots"], answerIndex: 2, explanation: "The square root of a negative number is not real." },
    ],
    importantQuestions: [
      "Derive the quadratic formula by completing the square.",
      "Explain the significance of the discriminant.",
      "Find the vertex of y = x² − 4x + 3.",
    ],
    videoScript: [
      { time: "0:00", narration: "A quadratic equation has the form ax² + bx + c = 0." },
      { time: "0:40", narration: "Three methods: factorise, complete the square, or use the formula." },
      { time: "1:20", narration: "The discriminant b² − 4ac tells you how many real roots exist." },
      { time: "2:00", narration: "The graph is a parabola; a > 0 opens upward." },
      { time: "2:40", narration: "The axis of symmetry is x = −b/2a." },
    ],
  },
  {
    subject: "Biology", title: "Lecture 6 — Photosynthesis & Chloroplasts", lectureDate: "2026-02-02",
    durationMinutes: 50,
    transcript:
      "Today we study photosynthesis. Photosynthesis is the process by which green plants convert light energy into chemical energy stored in glucose. The overall equation is six carbon dioxide plus six water, in the presence of light and chlorophyll, giving glucose plus six oxygen. The process happens in the chloroplast. The light dependent reactions occur in the thylakoid membrane and produce ATP and NADPH while splitting water and releasing oxygen. The light independent reactions, also called the Calvin cycle, occur in the stroma and use ATP and NADPH to fix carbon dioxide into glucose. Chlorophyll absorbs mainly red and blue light and reflects green light, which is why leaves look green. Factors affecting the rate are light intensity, carbon dioxide concentration and temperature. Remember that respiration is the opposite process and happens in the mitochondria.",
    summary: "Explains the two stages of photosynthesis, the role of chlorophyll, and limiting factors.",
    keyPoints: [
      "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      "Light reactions in thylakoids, Calvin cycle in the stroma",
      "Chlorophyll absorbs red and blue, reflects green",
      "Rate depends on light, CO₂ and temperature",
    ],
    importantTopics: ["Overall equation", "Light reactions", "Calvin cycle", "Limiting factors"],
    notes: [
      "Photosynthesis converts light energy into chemical energy.",
      "Site: chloroplast (thylakoid + stroma).",
      "Light reactions: split water, make ATP and NADPH, release O₂.",
      "Calvin cycle: fix CO₂ into glucose using ATP and NADPH.",
    ],
    mcqs: [
      { question: "The site of the light reactions is the:", options: ["Stroma", "Thylakoid membrane", "Mitochondria", "Nucleus"], answerIndex: 1, explanation: "Light reactions occur in the thylakoid membranes." },
      { question: "Which gas is released during photosynthesis?", options: ["CO₂", "Oxygen", "Nitrogen", "Hydrogen"], answerIndex: 1, explanation: "Water is split and oxygen is released." },
    ],
    importantQuestions: [
      "Write the balanced equation of photosynthesis.",
      "Compare the light dependent and light independent reactions.",
      "Explain three factors that limit the rate of photosynthesis.",
    ],
    videoScript: [
      { time: "0:00", narration: "Photosynthesis turns light energy into chemical energy." },
      { time: "0:40", narration: "The overall equation produces glucose and oxygen." },
      { time: "1:20", narration: "Light reactions happen in the thylakoid and release oxygen." },
      { time: "2:00", narration: "The Calvin cycle in the stroma fixes carbon dioxide." },
      { time: "2:40", narration: "Light, carbon dioxide and temperature limit the rate." },
    ],
  },
];
