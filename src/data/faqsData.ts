export interface FAQItem {
  id: string;
  category: "General" | "Consultations" | "Conditions" | "Treatment & Recovery";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  "General",
  "Consultations",
  "Conditions",
  "Treatment & Recovery",
] as const;

export const CATEGORY_DESCRIPTIONS: Record<typeof FAQ_CATEGORIES[number], string> = {
  General:
    "Foundational information about Mr Mohit Sethi's orthopaedic credentials, clinical background, and primary hospital practice locations.",
  Consultations:
    "Guidance on booking outpatient appointments, insured and self-funding pathways, and what to bring to your initial consultation.",
  Conditions:
    "An overview of adult foot and ankle pathologies evaluated and treated, including bunions, sports injuries, and joint degeneration.",
  "Treatment & Recovery":
    "Insights into surgical decision-making, conservative rehabilitation, day-case surgery, and expected recovery milestones.",
};

export const FAQ_ITEMS: FAQItem[] = [
  // General
  {
    id: "gen-1",
    category: "General",
    question: "What conditions does Mr Sethi specialise in?",
    answer:
      "Mr Mohit Sethi specialises in adult foot and ankle surgery. His subspecialist practice encompasses reconstructive bunion surgery (hallux valgus), sports ligament tears, tendon disorders, big toe joint arthritis (hallux rigidus), joint replacements, and degenerative foot and ankle arthritis.",
  },
  {
    id: "gen-2",
    category: "General",
    question: "Where does Mr Sethi practise?",
    answer:
      "Mr Sethi practises in the United Kingdom as a Consultant Orthopaedic Surgeon at Woodlands Hospital (Circle Health Group) in Darlington for private and insured patients, and at the University Hospital of North Tees and Hartlepool NHS Foundation Trust.",
  },
  {
    id: "gen-3",
    category: "General",
    question: "What qualifications and registrations does Mr Sethi hold?",
    answer:
      "Mr Sethi completed his MBBS, postgraduate orthopaedic residency with a Gold Medal distinction, Master of Surgery (MCh Orth) from Edge Hill University in the UK, an advanced UK subspecialist Foot & Ankle Fellowship, and is listed on the GMC Specialist Register in Trauma & Orthopaedic Surgery following FRCS.",
  },

  // Consultations
  {
    id: "con-1",
    category: "Consultations",
    question: "How can I enquire about a consultation?",
    answer:
      "You can submit an appointment enquiry through the website's consultation form or contact Woodlands Hospital directly. The clinic administrative team will assist in scheduling an outpatient appointment at a suitable date and time.",
  },
  {
    id: "con-2",
    category: "Consultations",
    question: "Can I arrange a private consultation?",
    answer:
      "Yes. Mr Sethi welcomes self-funding patients as well as patients with private medical insurance. Insured patients are advised to obtain an authorisation code from their insurer before attending.",
  },
  {
    id: "con-3",
    category: "Consultations",
    question: "What information should I bring to my appointment?",
    answer:
      "Please bring any relevant prior imaging reports (such as X-rays, ultrasound scans, or MRI discs), a current list of prescribed medications, details of your private medical insurance policy (if applicable), and footwear you wear regularly so your biomechanics can be assessed.",
  },

  // Conditions
  {
    id: "cnd-1",
    category: "Conditions",
    question: "What types of foot and ankle conditions can be assessed?",
    answer:
      "A wide range of adult conditions are assessed, including forefoot deformities (bunions, hammer toes, Morton's neuroma), midfoot arthritis, flatfoot or high-arch deformities, acute and chronic ankle ligament instability, Achilles tendon disorders, and plantarfascitis.",
  },
  {
    id: "cnd-2",
    category: "Conditions",
    question: "What treatment options may be available for bunions?",
    answer:
      "Management begins with conservative options such as footwear optimisation, orthotic insoles, and activity adjustments. For painful, progressive deformities that impair daily function, modern corrective osteotomies realign the joint with rigid internal fixation to enable early healing.",
  },
  {
    id: "cnd-3",
    category: "Conditions",
    question: "Can sports injuries be treated without surgery?",
    answer:
      "Yes, the majority of acute ankle sprains and soft-tissue injuries respond favourably to structured functional rehabilitation, targeted physiotherapy, and supportive bracing. Surgery is reserved for complete tendon ruptures, unstable fractures, or chronic mechanical instability.",
  },

  // Treatment & Recovery
  {
    id: "rec-1",
    category: "Treatment & Recovery",
    question: "Does every foot or ankle problem require surgery?",
    answer:
      "No. Surgery is considered only after thorough clinical assessment and when conservative non-surgical treatments—such as specialised physiotherapy, custom orthotics, footwear modifications, or targeted injections—have been explored or are not clinically indicated.",
  },
  {
    id: "rec-2",
    category: "Treatment & Recovery",
    question: "How is a personalised treatment plan determined?",
    answer:
      "Your plan is determined collaboratively during an unhurried consultation. Mr Sethi evaluates your clinical history, physical examination, and diagnostic imaging in the context of your personal lifestyle, profession, and physical goals.",
  },
  {
    id: "rec-3",
    category: "Treatment & Recovery",
    question: "Does recovery depend on the type of procedure performed?",
    answer:
      "Yes. Recovery timelines vary widely depending on whether the procedure involves soft-tissue repair, joint-preserving osteotomy, or joint fusion. You will receive a clear, tailored post-operative plan detailing weight-bearing status, elevation, physiotherapy, and return-to-activity milestones.",
  },
];
