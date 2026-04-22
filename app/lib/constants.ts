export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#partnerships" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const STATS = [
  { value: "10K+", label: "Professionals Trained", icon: "👥" },
  { value: "200+", label: "Sessions Delivered", icon: "🎓" },
  { value: "5K+", label: "Learners Enrolled", icon: "📚" },
];

export const PARTNERS = [
  { name: "Reliance", abbr: "Reliance" },
  { name: "HCL", abbr: "HCL" },
  { name: "IBM", abbr: "IBM" },
  { name: "CRF", abbr: "CRF" },
  { name: "ADP", abbr: "ADP" },
  { name: "Bayer", abbr: "Bayer" },
];

export const DOMAINS = [
  {
    title: "Product & Innovation Hub",
    desc: "Drive product thinking and innovation culture across teams.",
    icon: "💡",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Gen-AI Mastery",
    desc: "Equip teams with cutting-edge generative AI skills and tools.",
    icon: "🤖",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Leadership Elevation",
    desc: "Develop strategic leaders who inspire and execute at scale.",
    icon: "🏆",
    color: "from-amber-500 to-amber-600",
  },
  {
    title: "Tech & Data Insights",
    desc: "Build data literacy and engineering capabilities enterprise-wide.",
    icon: "📊",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Operations Excellence",
    desc: "Streamline processes and build operational resilience.",
    icon: "⚙️",
    color: "from-red-500 to-red-600",
  },
  {
    title: "Digital Enterprise",
    desc: "Accelerate digital transformation across your organization.",
    icon: "🌐",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    title: "Fintech Innovation Lab",
    desc: "Master financial technology, compliance, and digital banking.",
    icon: "💳",
    color: "from-indigo-500 to-indigo-600",
  },
];

export const TIMELINE_STEPS = [
  {
    step: 1,
    title: "Tailored Solutions",
    desc: "Programs designed around your organization's unique goals and challenges.",
  },
  {
    step: 2,
    title: "Expert Guidance",
    desc: "World-class faculty with deep industry and academic expertise.",
  },
  {
    step: 3,
    title: "Innovative Framework",
    desc: "Proprietary CAT methodology that ensures real-world applicability.",
  },
  {
    step: 4,
    title: "Advanced Technology",
    desc: "AI-powered learning platforms and state-of-the-art digital tools.",
  },
  {
    step: 5,
    title: "Diverse Offerings",
    desc: "Broad curriculum spanning tech, leadership, data, and business.",
  },
  {
    step: 6,
    title: "Proven Impact",
    desc: "Measurable outcomes backed by ROI data and partner success stories.",
  },
  {
    step: 7,
    title: "Flexible Delivery",
    desc: "Live online, on-site, and hybrid formats to fit your workforce.",
  },
];

export const COURSE_CARDS = [
  {
    title: "Program Specific",
    desc: "End-to-end learning journeys aligned to career tracks and business roles.",
    icon: "🎯",
  },
  {
    title: "Industry Specific",
    desc: "Curated content built around the nuances of your sector and domain.",
    icon: "🏭",
  },
  {
    title: "Topic Specific",
    desc: "Focused sprints on high-impact skills — from AI to agile to analytics.",
    icon: "📌",
  },
  {
    title: "Level Specific",
    desc: "Right-fit programs for freshers, mid-career professionals, and senior leaders.",
    icon: "📈",
  },
];

export const AUDIENCE = [
  {
    title: "Tech Professionals",
    desc: "Engineers, developers, and architects leveling up with modern skills.",
    icon: "💻",
  },
  {
    title: "Non-Tech Professionals",
    desc: "Business, ops, and functional teams gaining digital fluency.",
    icon: "📋",
  },
  {
    title: "Emerging Professionals",
    desc: "New joiners and early-career talent building strong foundations.",
    icon: "🌱",
  },
  {
    title: "Senior Professionals",
    desc: "Leaders and managers sharpening strategy, vision, and execution.",
    icon: "🎖️",
  },
];

export const CAT_STEPS = [
  {
    id: "C",
    title: "Concept",
    desc: "Strong theoretical foundations with curated IIT/IIM-backed content.",
    color: "bg-blue-600",
  },
  {
    id: "A",
    title: "Application",
    desc: "Hands-on projects, case studies, and real business scenarios.",
    color: "bg-indigo-600",
  },
  {
    id: "T",
    title: "Tools",
    desc: "Practical mastery of industry-standard platforms and toolkits.",
    color: "bg-blue-800",
  },
];

export const FAQ_CATEGORIES = ["About the Course", "About the Delivery", "Miscellaneous"];

export const FAQS: Record<string, { question: string; answer: string }[]> = {
  "About the Course": [
    {
      question: "What types of courses does Accredian Enterprise offer?",
      answer:
        "We offer a broad range of programs spanning Gen-AI, Product Management, Data Science, Leadership, Fintech, and more — all delivered by IIT/IIM-affiliated experts with a focus on real-world application.",
    },
    {
      question: "Are the programs certified?",
      answer:
        "Yes. Participants receive certificates from Accredian in collaboration with premier IIT and IIM institutions, recognized across industries.",
    },
    {
      question: "Can we customize the curriculum for our organization?",
      answer:
        "Absolutely. Every program can be tailored — content, depth, format, and assessment — to match your team's role, level, and business objectives.",
    },
    {
      question: "How long are the programs?",
      answer:
        "Program duration ranges from 1-day workshops to 6-month structured learning journeys, depending on the scope and topic chosen.",
    },
  ],
  "About the Delivery": [
    {
      question: "What delivery modes are available?",
      answer:
        "We support live online (instructor-led), on-site at your premises, hybrid, and self-paced asynchronous formats — giving you flexibility to choose what fits your workforce.",
    },
    {
      question: "How are sessions scheduled for enterprise batches?",
      answer:
        "Sessions are scheduled in coordination with your HR/L&D team, considering time zones, work hours, and business priorities to minimize disruption.",
    },
    {
      question: "Can employees join sessions from multiple locations?",
      answer:
        "Yes. Our platform supports multi-city, multi-country participation for distributed teams with no loss in experience quality.",
    },
  ],
  "Miscellaneous": [
    {
      question: "Is there post-program support?",
      answer:
        "Yes. Participants get access to recorded sessions, community forums, alumni networks, and career support resources after program completion.",
    },
    {
      question: "How do we get started with an enterprise partnership?",
      answer:
        "Simply click 'Enquire Now' or 'Contact Us', share your goals, and our enterprise team will reach out within 24 hours to design a plan for you.",
    },
    {
      question: "What is the minimum batch size for enterprise training?",
      answer:
        "We typically work with batches of 10 or more. However, we can accommodate smaller cohorts for specialized leadership programs.",
    },
  ],
};

export const TESTIMONIALS = [
  {
    company: "ADP",
    logo: "ADP",
    quote:
      "The Accredian Enterprise program transformed how our tech teams approach data-driven decision making. The practical case studies directly mapped to our workflows.",
    author: "Priya Mehta",
    role: "VP of Engineering, ADP India",
    color: "from-red-500 to-red-600",
  },
  {
    company: "Bayer",
    logo: "Bayer",
    quote:
      "Exceptional program quality. The Gen-AI module helped our R&D and operations teams unlock automation opportunities they hadn't previously considered.",
    author: "Sanjay Kumar",
    role: "Head of Digital Transformation, Bayer",
    color: "from-green-500 to-green-600",
  },
  {
    company: "HCL",
    logo: "HCL",
    quote:
      "Accredian's tailored approach to enterprise learning is unmatched. The instructors bring both academic rigor and industry depth that our managers immediately valued.",
    author: "Rekha Nair",
    role: "L&D Director, HCL Technologies",
    color: "from-blue-500 to-blue-600",
  },
];
