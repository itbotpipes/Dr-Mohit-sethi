export interface Treatment {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyPoints: string[];
  isFeatured?: boolean;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  institution?: string;
  description: string;
  badge?: string;
}

export interface Membership {
  number: string;
  name: string;
  abbreviation: string;
  category: string;
}

export interface LocationInfo {
  name: string;
  trustOrGroup: string;
  location: string;
  patientTypes: string[];
  description: string;
  status: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface PatientResourceTab {
  id: string;
  name: string;
  shortDescription: string;
  involves: string;
  reasonsForAssessment: string[];
  generalManagement: string[];
  questionsToAsk: string[];
}

export const DOCTOR_INFO = {
  name: "Mr Mohit Sethi",
  title: "Consultant Orthopaedic Surgeon",
  specialisation: "Foot & Ankle Surgery",
  subspecialties: [
    "Foot & Ankle Surgery",
    "Sports Injuries",
    "Bunion Correction Surgery",
    "Big Toe Joint Replacement",
    "Arthritis Treatment",
  ],
  experienceSummary: "Over 15 years in orthopaedics",
  registration: {
    status: "GMC Specialist Register (2024)",
    gmcNumberStatus: "Verification details pending administrative confirmation",
  },
  contacts: {
    emailPending: "pending confirmation",
    phonePending: "pending confirmation",
    bookingUrlPending: "pending confirmation",
  },
  hospitals: [
    {
      name: "Woodlands Hospital",
      location: "Darlington, United Kingdom",
      type: "Independent Hospital / Circle Health Group",
      notes: "Consultant Orthopaedic Surgeon practising in foot & ankle surgery.",
    },
    {
      name: "University Hospital of North Tees and Hartlepool",
      location: "United Kingdom",
      type: "NHS Foundation Trust",
      notes: "Consultant Orthopaedic Surgeon as stated in verified profile.",
    },
  ],
  carePhilosophy:
    "Comprehensive, personalised care tailored to each patient's individual needs. Grounded in thorough clinical assessment, clear communication, and evidenced surgical practice.",
};

export const NAVIGATION_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Patient Care", href: "#care" },
  { label: "Contact", href: "#contact" },
];

export const CREDIBILITY_PILLARS = [
  {
    number: "15+",
    suffix: "Years",
    label: "Orthopaedic Experience",
    subtext: "UK and international consultant practice",
  },
  {
    number: "GMC",
    suffix: "FRCS",
    label: "UK Specialist Register",
    subtext: "Admitted in 2024 following FRCS",
  },
  {
    number: "F&A",
    suffix: "Fellow",
    label: "Foot & Ankle Specialist",
    subtext: "Advanced UK fellowship trained",
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: "foot-and-ankle",
    number: "01",
    title: "Foot & Ankle Surgery",
    subtitle: "Comprehensive Specialist Surgical Management",
    description:
      "Specialist clinical assessment and advanced surgical management of complex foot and ankle conditions, with individualised treatment pathways designed around functional recovery.",
    keyPoints: [
      "Specialist surgical assessment & diagnosis",
      "Hindfoot, midfoot & forefoot reconstruction",
      "Individualised surgical recovery pathways",
    ],
    isFeatured: true,
  },
  {
    id: "sports-injuries",
    number: "02",
    title: "Sports Injuries",
    subtitle: "Mobility, Activity & Performance Restoration",
    description:
      "Expert assessment and tailored management of acute and chronic sports injuries affecting mobility, stability, and biomechanical performance in active individuals.",
    keyPoints: [
      "Ligament and tendon injury assessment",
      "Stress fractures & joint instability",
      "Structured rehabilitation planning",
    ],
  },
  {
    id: "bunion-correction",
    number: "03",
    title: "Bunion Correction",
    subtitle: "Modern Alignment & Deformity Correction",
    description:
      "Individualised assessment and contemporary surgical treatment options for hallux valgus (bunions), focused on relieving discomfort, correcting alignment, and restoring normal foot mechanics.",
    keyPoints: [
      "Careful structural & biomechanical evaluation",
      "Modern corrective osteotomies",
      "Tailored weight-bearing guidance",
    ],
  },
  {
    id: "big-toe-replacement",
    number: "04",
    title: "Big Toe Joint Replacement",
    subtitle: "Targeted First MTP Joint Solutions",
    description:
      "Assessment and precise surgical treatment planning for selected conditions affecting the first metatarsophalangeal (MTP) joint, including advanced hallux rigidus.",
    keyPoints: [
      "Cartilage assessment & joint preservation options",
      "Selective joint arthroplasty vs fusion discussion",
      "Post-operative mobility restoration",
    ],
  },
  {
    id: "arthritis-treatment",
    number: "05",
    title: "Arthritis Treatment",
    subtitle: "Joint Preservation & Pain Management",
    description:
      "Comprehensive management of degenerative and post-traumatic arthritis affecting foot and ankle joints, carefully balanced between conservative measures and surgical reconstruction.",
    keyPoints: [
      "Staged non-surgical and surgical options",
      "Subtalar, midtarsal & ankle joint care",
      "Restoration of comfortable everyday walking",
    ],
  },
];

export const CAREER_MILESTONES: TimelineMilestone[] = [
  {
    year: "2006",
    title: "Medical Graduation",
    institution: "Medical School, India",
    description:
      "Graduated from medical school in India, building foundational clinical acumen and surgical disciplines.",
  },
  {
    year: "2011",
    title: "Orthopaedic Specialist Training",
    institution: "Orthopaedic Residency",
    badge: "Gold Medallist",
    description:
      "Completed rigorous orthopaedic specialty training, earning a Gold Medal for exceptional academic and clinical performance.",
  },
  {
    year: "2019",
    title: "Master of Surgery (MCh Orth)",
    institution: "Edge Hill University, United Kingdom",
    description:
      "Awarded Master of Surgery (MCh) in Orthopaedics in the United Kingdom, strengthening academic rigour and evidence-based surgical methodologies.",
  },
  {
    year: "2022",
    title: "Advanced Specialist Fellowship",
    institution: "NHS Specialist Centres, United Kingdom",
    badge: "Foot & Ankle Fellowship",
    description:
      "Completed advanced subspecialist fellowship training in complex Foot & Ankle Surgery in the UK, mastering intricate reconstructive procedures.",
  },
  {
    year: "2024",
    title: "UK Specialist Register Recognition",
    institution: "General Medical Council / Royal Colleges",
    badge: "GMC Specialist Register",
    description:
      "Formally admitted to the General Medical Council (GMC) Specialist Register in Trauma & Orthopaedic Surgery following attainment of FRCS.",
  },
];

export const MEMBERSHIPS: Membership[] = [
  {
    number: "01",
    name: "Royal College of Surgeons of Edinburgh",
    abbreviation: "RCSEd",
    category: "Fellowship & Surgical Governance",
  },
  {
    number: "02",
    name: "British Orthopaedic Association",
    abbreviation: "BOA",
    category: "National Orthopaedic Body",
  },
  {
    number: "03",
    name: "British Orthopaedic Foot & Ankle Society",
    abbreviation: "BOFAS",
    category: "Subspecialty Society",
  },
  {
    number: "04",
    name: "British Medical Association",
    abbreviation: "BMA",
    category: "Professional Medical Association",
  },
];

export const PROFESSIONAL_ACTIVITIES = [
  {
    title: "Medical Education & Training",
    role: "Accredited Clinical Trainer",
    description:
      "Actively involved in teaching, examining, and supervising junior orthopaedic doctors and specialty registrars, maintaining the highest clinical standards across UK training programmes.",
  },
  {
    title: "Research & Academic Contributions",
    role: "Orthopaedic Research Contributor",
    description:
      "Committed to advancing surgical knowledge through multiple peer-reviewed publications and clinical contributions within trauma and orthopaedic surgery.",
  },
];

export const PATIENT_APPROACH_STAGES = [
  {
    stage: "01",
    name: "Listen & Assess",
    subtitle: "Understanding your symptoms, circumstances & clinical needs",
    description:
      "Every consultation begins with an unhurried, attentive review of your symptoms, activity goals, and medical history, followed by a dedicated physical and biomechanical examination.",
    focusAreas: [
      "Detailed symptom history & lifestyle impact",
      "Targeted biomechanical and joint evaluation",
      "Review of previous scans, x-rays, or therapies",
    ],
  },
  {
    stage: "02",
    name: "Explain & Plan",
    subtitle: "Discussing investigations, options, benefits & potential risks",
    description:
      "Clear, candid discussion of the diagnosis. Together, we explore appropriate investigations, non-operative pathways, and surgical interventions, ensuring you are fully informed.",
    focusAreas: [
      "Plain-English explanation of anatomical findings",
      "Non-surgical options compared with surgery",
      "Transparent breakdown of benefits, limits & risks",
    ],
  },
  {
    stage: "03",
    name: "Treat & Support",
    subtitle: "Providing tailored care and guidance through recovery",
    description:
      "Whether proceeding with operative intervention or conservative care, your treatment plan is individualised, supported by structured follow-up and multidisciplinary rehabilitation.",
    focusAreas: [
      "Precise surgical execution or targeted conservative care",
      "Structured post-operative weight-bearing instructions",
      "Collaborative physiotherapy and long-term support",
    ],
  },
];

export const PATIENT_RESOURCE_TABS: PatientResourceTab[] = [
  {
    id: "conditions",
    name: "Foot & Ankle Conditions",
    shortDescription:
      "An overview of structural, degenerative, and traumatic conditions affecting the hindfoot, midfoot, and ankle.",
    involves:
      "The foot and ankle comprise 26 bones, 33 joints, and over 100 muscles, tendons, and ligaments working in precise harmony. Pain or instability can arise from joint wear, tendon pathology, chronic sprains, or biomechanical misalignment.",
    reasonsForAssessment: [
      "Persistent pain during weight-bearing or walking",
      "Recurrent swelling, stiffness, or sensation of 'giving way'",
      "Visible deformities, bony prominences, or altered gait",
      "Lack of improvement after conservative physiotherapy",
    ],
    generalManagement: [
      "Activity modification, supportive footwear, and orthotic inserts",
      "Diagnostic imaging (weight-bearing radiographs, MRI, or CT)",
      "Targeted physiotherapy and joint strengthening programmes",
      "Surgical intervention when non-operative treatment fails to provide relief",
    ],
    questionsToAsk: [
      "Which specific joint or tendon is causing my symptoms?",
      "Are there non-surgical interventions we should explore first?",
      "What imaging or diagnostic tests are recommended?",
      "What is the expected timeline for functional improvement?",
    ],
  },
  {
    id: "bunions",
    name: "Bunions (Hallux Valgus)",
    shortDescription:
      "Understanding the progressive deviation of the big toe joint and contemporary corrective strategies.",
    involves:
      "A bunion is a structural deformity where the first metatarsal drifts outward and the big toe angles toward the second toe. Over time, friction against footwear, joint inflammation, and altered weight distribution cause discomfort.",
    reasonsForAssessment: [
      "Pain over the medial prominence worsened by shoes",
      "Difficulty finding comfortable footwear or participating in hobbies",
      "Progressive crowding or overlapping of adjacent toes",
      "Secondary ball-of-foot pain (metatarsalgia)",
    ],
    generalManagement: [
      "Footwear optimisation with wider toe boxes and padding",
      "Custom or over-the-counter orthotics to redistribute pressure",
      "Carefully planned surgical realignment (osteotomy) when symptoms dictate",
      "Post-operative recovery with specialised protective footwear",
    ],
    questionsToAsk: [
      "Is surgery necessary, or can lifestyle adjustments manage my symptoms?",
      "What surgical technique is most suited to my foot anatomy?",
      "How soon can I bear weight and return to comfortable footwear?",
      "What are the realistic recovery phases following bunion surgery?",
    ],
  },
  {
    id: "sports-injuries",
    name: "Sports Injuries",
    shortDescription:
      "Sprains, tendon tears, and acute trauma sustained during athletic participation or active lifestyles.",
    involves:
      "High impact and rapid changes of direction place tremendous stress on ankle ligaments, the Achilles tendon, and forefoot structures. Prompt specialist evaluation ensures acute injuries do not progress to chronic instability.",
    reasonsForAssessment: [
      "Acute ankle inversion injury with severe swelling and bruising",
      "Sudden 'snap' or acute pain in the calf or Achilles region",
      "Persistent sense of instability or apprehension on uneven ground",
      "Inability to bear weight immediately after the incident",
    ],
    generalManagement: [
      "Immediate protection, rest, compression, and elevation (PRICE protocol)",
      "Prompt clinical evaluation and ligament-specific imaging",
      "Structured neuromuscular rehabilitation and proprioceptive training",
      "Ligament repair or reconstruction for persistent mechanical instability",
    ],
    questionsToAsk: [
      "Is there structural ligament damage or a hidden fracture?",
      "When is it safe to resume running or sport-specific drills?",
      "Would an ankle brace or orthotic support prevent recurrence?",
      "Is surgical stabilisation indicated for my activity level?",
    ],
  },
  {
    id: "arthritis",
    name: "Foot & Ankle Arthritis",
    shortDescription:
      "Joint wear and loss of protective cartilage across the ankle, subtalar, and big toe joints.",
    involves:
      "Osteoarthritis occurs when protective articular cartilage wears down over time, often accelerated by past trauma, fractures, or biomechanical stress. As the joint space narrows, patients experience stiffness, swelling, and deep aching pain.",
    reasonsForAssessment: [
      "Morning joint stiffness taking more than 30 minutes to ease",
      "Deep aching joint pain that worsens after walking or standing",
      "Loss of joint range of motion making stairs or inclines painful",
      "Bony spurs causing discomfort against shoes",
    ],
    generalManagement: [
      "Stiff-soled or rocker-bottom footwear to reduce joint excursion",
      "Low-impact exercise regimens and guided physical therapy",
      "Therapeutic joint injections under ultrasound or fluoroscopic guidance",
      "Surgical options: joint preservation, arthrodesis (fusion), or arthroplasty",
    ],
    questionsToAsk: [
      "Which joints in my foot or ankle are affected by arthritis?",
      "What non-surgical measures offer the best symptom relief?",
      "What are the relative advantages of joint fusion vs joint replacement?",
      "How will surgery affect my day-to-day mobility and walking gait?",
    ],
  },
];

export const PRACTICE_LOCATIONS: LocationInfo[] = [
  {
    name: "Woodlands Hospital",
    trustOrGroup: "Circle Health Group",
    location: "Darlington, County Durham, United Kingdom",
    patientTypes: ["Self-Pay", "Private Medical Insurance", "NHS Referrals"],
    description:
      "Consultant Orthopaedic Surgeon delivering specialist foot and ankle outpatient consultations, modern diagnostic imaging, and surgical procedures in a dedicated private hospital environment.",
    status: "Active Consultant Practice",
  },
  {
    name: "University Hospital of North Tees & Hartlepool",
    trustOrGroup: "North Tees and Hartlepool NHS Foundation Trust",
    location: "Stockton-on-Tees / Hartlepool, United Kingdom",
    patientTypes: ["NHS Patients", "Trauma & Elective Orthopaedics"],
    description:
      "Consultant Orthopaedic Surgeon providing comprehensive elective foot and ankle surgical services, acute trauma management, and specialty registrar clinical supervision within the NHS.",
    status: "Active Consultant Practice",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What conditions does Mr Sethi specialise in?",
    answer:
      "Mr Mohit Sethi specialises in all aspects of adult foot and ankle surgery. His subspecialist clinical focus includes bunion correction (hallux valgus), big toe joint arthritis and joint replacement, acute and chronic sports injuries of the foot and ankle, tendon disorders, ankle instability, and degenerative foot arthritis.",
  },
  {
    id: "faq-2",
    question: "Can I arrange a private consultation?",
    answer:
      "Yes. Mr Sethi consults at Woodlands Hospital in Darlington and accepts self-funding patients as well as patients with private medical insurance. Patients may also be referred through their GP or allied healthcare professional. Contact details will be published once administrative setup is completed.",
  },
  {
    id: "faq-3",
    question: "What should I bring to my first appointment?",
    answer:
      "Please bring any relevant prior imaging reports (such as X-rays, MRI scans, or ultrasound scans) if available, a current list of prescribed medications, details of your private medical insurance policy (if applicable), and comfortable footwear that you wear regularly so your wear patterns and foot mechanics can be assessed.",
  },
  {
    id: "faq-4",
    question: "Does every foot or ankle condition need surgery?",
    answer:
      "No. Surgery is typically considered only after thorough clinical assessment and when conservative non-surgical treatments—such as specialised physiotherapy, custom orthotics, footwear modifications, or targeted therapeutic injections—have been explored or are not clinically indicated.",
  },
  {
    id: "faq-5",
    question: "Where does Mr Sethi practise?",
    answer:
      "Mr Sethi practises in the United Kingdom as a Consultant Orthopaedic Surgeon at Woodlands Hospital in Darlington, and at the University Hospital of North Tees and Hartlepool NHS Foundation Trust.",
  },
  {
    id: "faq-6",
    question: "How can I find out which treatment is appropriate for me?",
    answer:
      "The most appropriate treatment pathway is determined during a comprehensive clinical consultation. This involves taking a detailed history of your symptoms, a careful physical examination, and review of appropriate diagnostic imaging to tailor an evidence-based plan for your specific lifestyle and functional goals.",
  },
];
