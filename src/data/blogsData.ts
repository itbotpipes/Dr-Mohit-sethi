export interface BlogArticle {
  slug: string;
  title: string;
  category: "Bunions" | "Sports Injuries" | "Arthritis" | "Foot & Ankle Health" | "Patient Education";
  excerpt: string;
  readTime: string;
  reviewDate: string;
  author: string;
  authorRole: string;
  heroImage: string;
  heroImageAlt: string;
  content: {
    leadParagraph: string;
    sections: {
      heading: string;
      subheading?: string;
      paragraphs: string[];
      keyTakeaway?: string;
    }[];
    clinicalDisclaimer: string;
    references: string[];
  };
}

export const BLOG_CATEGORIES = [
  "All Articles",
  "Foot & Ankle Health",
  "Sports Injuries",
  "Bunions",
  "Arthritis",
  "Patient Education",
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "understanding-bunions-hallux-valgus",
    title: "Understanding Bunions: Anatomy, Progression & Modern Realignment",
    category: "Bunions",
    excerpt:
      "A comprehensive clinical overview of hallux valgus deformity, biomechanical drivers, conservative measures, and when surgical correction is considered.",
    readTime: "5 min read",
    reviewDate: "Clinical Educational Review · 2024",
    author: "Mr Mohit Sethi",
    authorRole: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    heroImage: "/images/editorial/bunion_feet.jpg",
    heroImageAlt: "Orthopaedic anatomical assessment of foot alignment and bunion care",
    content: {
      leadParagraph:
        "Hallux valgus—commonly referred to as a bunion—is one of the most frequent structural conditions presenting to foot and ankle surgeons. While frequently regarded simply as a cosmetic prominence on the inside of the foot, it is fundamentally a progressive, three-dimensional skeletal deviation involving the first metatarsal and great toe.",
      sections: [
        {
          heading: "Biomechanical Drivers of Hallux Valgus",
          subheading: "Why bunions develop and gradually progress over time",
          paragraphs: [
            "A bunion does not represent an isolated bone growth; rather, it is a subluxation of the first metatarsophalangeal (MTP) joint. The first metatarsal drifts medially toward the midline of the body, while the hallux (great toe) angles laterally toward the adjacent toes.",
            "Genetic factors play a dominant role in predisposing patients to bunions. Ligamentous laxity, joint hypermobility, flatfoot morphology (pes planus), and family history frequently interact with external factors such as restrictive, narrow footwear.",
          ],
          keyTakeaway:
            "A bunion is a structural bony misalignment rather than an extra bone growth. Non-surgical measures manage discomfort but cannot straighten established bone deviation.",
        },
        {
          heading: "Conservative Management Approaches",
          subheading: "First-line interventions to reduce friction and pressure",
          paragraphs: [
            "In early or moderate stages, conservative treatment is strongly indicated to reduce pain and prevent skin irritation. The cornerstone of non-operative management is footwear modification: wide toe-box shoes, soft upper leather, and a low, supportive heel.",
            "Orthotic insoles and custom medial arch supports can help redistribute plantar weight away from the sensitive first metatarsal head. While orthoses do not correct the angular bone deformity, they frequently offer substantial symptomatic relief.",
          ],
        },
        {
          heading: "When Is Surgical Correction Indicated?",
          subheading: "Clinical indications and modern osteotomy techniques",
          paragraphs: [
            "Surgery is considered only when persistent pain, difficulty fitting standard footwear, or progressive deformity significantly impair an individual's daily quality of life and activities, despite sensible footwear adjustments.",
            "Modern bunion surgery involves precise corrective osteotomies (bone cuts) that realign the first metatarsal in three dimensions. The realigned bone fragments are rigidly stabilised with low-profile titanium screws, allowing early heel-weight-bearing in a protective surgical shoe.",
          ],
          keyTakeaway:
            "Surgery is indicated for persistent symptoms and functional impairment, never for cosmetic reasons alone.",
        },
      ],
      clinicalDisclaimer:
        "This article provides general medical education and does not replace an individual clinical evaluation. Symptoms and treatment options vary based on patient anatomy and clinical assessment.",
      references: [
        "British Orthopaedic Foot & Ankle Society (BOFAS) — Hallux Valgus Patient Information Guidelines.",
        "Royal College of Surgeons of Edinburgh — Principles of Adult Foot & Ankle Reconstructive Surgery.",
        "NICE Guidelines — Surgical Correction of Hallux Valgus and First MTP Joint Deformities.",
      ],
    },
  },
  {
    slug: "recovering-from-ankle-ligament-injuries",
    title: "Managing Ankle Sprains: From Acute Care to Functional Stability",
    category: "Sports Injuries",
    excerpt:
      "How clinical examination and diagnostic imaging differentiate simple lateral ligament sprains from syndesmotic high ankle tears and chronic mechanical instability.",
    readTime: "6 min read",
    reviewDate: "Clinical Educational Review · 2024",
    author: "Mr Mohit Sethi",
    authorRole: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    heroImage: "/images/editorial/runner_trail.jpg",
    heroImageAlt: "Athletic trail runner demonstrating restored lower limb mobility",
    content: {
      leadParagraph:
        "Inversion ankle injuries are among the most common presentations in both athletic and everyday environments. While many lateral ligament sprains resolve smoothly with standard functional rehabilitation, up to 20% of patients experience persistent pain, recurrent giving way, or hidden syndesmotic damage.",
      sections: [
        {
          heading: "Anatomy of the Lateral Ligament Complex",
          subheading: "Understanding the anterior talofibular and calcaneofibular ligaments",
          paragraphs: [
            "The lateral ankle ligament complex comprises three key structures: the Anterior Talofibular Ligament (ATFL), the Calcaneofibular Ligament (CFL), and the Posterior Talofibular Ligament (PTFL). The ATFL is the weakest and most frequently injured during an inversion-plantarflexion twist.",
            "Clinical assessment must evaluate the integrity of these ligaments alongside the syndesmosis ('high ankle' ligaments) and peroneal tendons, which run directly behind the lateral malleolus.",
          ],
          keyTakeaway:
            "Persistent swelling beyond six weeks or an ongoing sensation of the ankle giving way warrants formal orthopaedic assessment to exclude osteochondral lesions or chronic ligament laxity.",
        },
        {
          heading: "Functional Rehabilitation & Proprioception",
          subheading: "The proven pathway back to athletic pursuits",
          paragraphs: [
            "Current clinical guidelines discourage prolonged strict immobilisation for uncomplicated sprains. Early protected weight-bearing with an anatomical lace-up ankle brace fosters organised collagen healing and prevents muscle atrophy.",
            "Progressive neuromuscular physiotherapy focusing on peroneal strengthening and balance (proprioception) training is the single most effective tool to restore dynamic joint stability.",
          ],
        },
        {
          heading: "Managing Chronic Mechanical Instability",
          subheading: "Anatomical reconstruction when conservative rehab is insufficient",
          paragraphs: [
            "When structured physiotherapy fails to restore stability and mechanical ligament laxity persists, surgical anatomical reconstruction (such as the modified Broström procedure) is explored. This procedure tightens and anchors the stretched ligaments back to the fibula.",
          ],
        },
      ],
      clinicalDisclaimer:
        "General health and rehabilitation advice. Acute traumatic injuries with inability to bear weight require clinical assessment and exclusion of fractures.",
      references: [
        "British Orthopaedic Association (BOA) — Clinical Practice Guidelines for Acute Ankle Ligament Tears.",
        "Journal of Foot and Ankle Surgery — Rehabilitation Protocols and Anatomic Reconstruction Outcomes.",
      ],
    },
  },
  {
    slug: "big-toe-joint-arthritis-cheilectomy-fusion-replacement",
    title: "Big Toe Arthritis (Hallux Rigidus): Joint Preservation vs Arthrodesis",
    category: "Arthritis",
    excerpt:
      "Evaluating modern surgical and non-surgical alternatives for pain relief, stiffness, and preserved mobility in first metatarsophalangeal joint osteoarthritis.",
    readTime: "5 min read",
    reviewDate: "Clinical Educational Review · 2024",
    author: "Mr Mohit Sethi",
    authorRole: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    heroImage: "/images/anatomy/arthritis.jpg",
    heroImageAlt: "Medical anatomical illustration of arthritic joint degeneration and cartilage preservation",
    content: {
      leadParagraph:
        "Osteoarthritis of the first metatarsophalangeal (MTP) joint, known clinically as hallux rigidus, causes progressive pain, stiffness, and the development of dorsal bony spurs (osteophytes) that restrict upward bending of the big toe during walking.",
      sections: [
        {
          heading: "Clinical Stages of Hallux Rigidus",
          subheading: "Differentiating early impingement from end-stage cartilage loss",
          paragraphs: [
            "In early stages, the joint cartilage is largely preserved, but prominent bony spurs develop along the top of the joint, causing painful mechanical impingement against shoes when taking a step.",
            "In advanced stages, the joint cartilage wears down completely, resulting in bone-on-bone friction, severe restriction in movement, and constant deep aching even at rest.",
          ],
          keyTakeaway:
            "A stiff-soled shoe or rocker-bottom sole reduces bending stress across the big toe joint and can significantly reduce walking pain.",
        },
        {
          heading: "Joint Preservation: Cheilectomy",
          subheading: "Removing mechanical spurs in early to moderate arthritis",
          paragraphs: [
            "For active individuals with preserved joint cartilage, a cheilectomy is a joint-sparing procedure where dorsal osteophytes are cleanly excised. This restores upward bending (dorsiflexion) and relieves footwear pressure without fusing the joint.",
          ],
        },
        {
          heading: "Arthrodesis (Joint Fusion) & Replacement",
          subheading: "Predictable, long-term relief for severe arthritis",
          paragraphs: [
            "For end-stage cartilage loss, first MTP joint arthrodesis remains the gold-standard surgical procedure. By permanently fusing the worn joint, pain is eliminated with high predictability, enabling patients to return to walking, hiking, and active lifestyles.",
          ],
        },
      ],
      clinicalDisclaimer:
        "Educational review only. Joint preservation suitability depends on radiographic joint space, functional goals, and specialist consultation.",
      references: [
        "BOFAS Evidence-Based Guidelines — Management of Hallux Rigidus.",
        "Clinical Orthopaedics and Related Research — Long-term outcomes of First MTP Arthrodesis.",
      ],
    },
  },
  {
    slug: "evidence-based-footwear-and-orthotics",
    title: "Orthotics and Footwear: Biomechanical Support for Everyday Movement",
    category: "Foot & Ankle Health",
    excerpt:
      "How custom orthoses assist plantar pressure distribution, and how to select footwear that accommodates foot morphology without exacerbating joint pain.",
    readTime: "4 min read",
    reviewDate: "Clinical Educational Review · 2024",
    author: "Mr Mohit Sethi",
    authorRole: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    heroImage: "/images/editorial/foot_walking.jpg",
    heroImageAlt: "Natural foot movement and healthy gait alignment",
    content: {
      leadParagraph:
        "The foot is a complex kinetic structure designed to absorb shock during initial heel strike and convert into a rigid lever for forward push-off. Selecting appropriate footwear and orthotics can often resolve symptoms without need for surgical intervention.",
      sections: [
        {
          heading: "The Role of Footwear in Symptom Control",
          subheading: "Features of supportive footwear for common foot disorders",
          paragraphs: [
            "Footwear plays an active role in symptom management. Characteristics such as a firm heel counter, torsional rigidity through the midfoot, and a gentle toe spring or rocker-bottom sole relieve mechanical stress on sensitive joints.",
            "Avoid footwear with narrow, pointed toe-boxes or unsupportive, completely flat soles, which increase forefoot friction and overstretch the plantar fascia.",
          ],
          keyTakeaway:
            "Footwear should match the natural shape of your foot, not compress it into an artificial contour.",
        },
        {
          heading: "Off-the-Shelf vs Custom Orthoses",
          subheading: "Understanding when custom fabrication makes a measurable difference",
          paragraphs: [
            "Good-quality prefabricated arch supports are frequently effective for initial symptom management in plantar fasciitis and mild arch strain.",
            "Custom-moulded orthotics are beneficial for complex structural deformities, fixed hindfoot malalignments, or diabetic pressure off-loading where precise contact is critical.",
          ],
        },
      ],
      clinicalDisclaimer:
        "General health guidance. Persistent plantar pain, numbness, or structural collapse requires specialist orthopaedic assessment.",
      references: [
        "British Foot & Ankle Society — Conservative Footwear & Orthotic Recommendations.",
      ],
    },
  },
  {
    slug: "preparing-for-foot-and-ankle-surgery",
    title: "Preparing for Day-Case Foot and Ankle Surgery: What to Expect",
    category: "Patient Education",
    excerpt:
      "A patient's guide to anaesthetic blocks, post-operative limb elevation, staged weight-bearing protocols, and planning a smooth recovery at home.",
    readTime: "6 min read",
    reviewDate: "Clinical Educational Review · 2024",
    author: "Mr Mohit Sethi",
    authorRole: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    heroImage: "/images/editorial/contact_hospital.jpg",
    heroImageAlt: "Modern surgical clinic exterior and patient consultation suites",
    content: {
      leadParagraph:
        "Most elective foot and ankle procedures are performed safely and comfortably as day cases. Preparing thoroughly in advance ensures confidence, minimizes discomfort, and promotes optimal tissue healing.",
      sections: [
        {
          heading: "Anaesthesia & Regional Nerve Blocks",
          subheading: "Effective pain relief during and immediately after surgery",
          paragraphs: [
            "Modern foot and ankle surgery frequently incorporates targeted regional ankle or popliteal nerve blocks. These blocks numb the operative area for 12 to 24 hours, dramatically reducing post-operative discomfort.",
            "You will be prescribed structured oral analgesics to begin before the local anaesthetic block wears off, ensuring a smooth transition.",
          ],
          keyTakeaway:
            "Limb elevation ('toes above the nose') during the first 10-14 days is the most crucial action to reduce swelling, alleviate pain, and promote wound healing.",
        },
        {
          heading: "Weight-Bearing & Home Preparation",
          subheading: "Arranging your environment for a safe recovery",
          paragraphs: [
            "Your surgeon will clarify your weight-bearing status: either fully non-weight-bearing with crutches or protected heel-weight-bearing in a specialized rigid-sole surgical shoe.",
            "Before your surgery date, prepare your home: arrange convenient ground-floor sleeping if stairs are difficult, clear pathways, and organize comfortable ice packs and pillows for limb elevation.",
          ],
        },
      ],
      clinicalDisclaimer:
        "Post-operative protocols vary by specific surgical procedure. Always follow the individualized discharge instructions provided by your clinical team.",
      references: [
        "Royal College of Surgeons — Day Case Surgery Patient Information.",
        "Woodlands Hospital & NHS North Tees — Patient Pathway Guidelines.",
      ],
    },
  },
];
