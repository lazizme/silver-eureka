// ============================================================
// TYPES
// ============================================================

export interface ScheduleClass {
  id: string;
  subject: string;
  professor: string;
  time: string;
  endTime: string;
  location: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  cancelled: boolean;
  color: string;
}

export interface HousingListing {
  id: string;
  title: string;
  image: string;
  price: number;
  location: string;
  city: string;
  university: string;
  rooms: number;
  area: number;
  tags: string[];
  verified: boolean;
  description: string;
  amenities: string[];
  contactName: string;
  contactPhone: string;
  postedAt: string;
}

export interface Discount {
  id: string;
  product: string;
  image: string;
  store: "Rimi" | "Maxima" | "Lidl";
  category: "Food" | "Drinks" | "Snacks" | "Dairy" | "Hygiene";
  discountPercent: number;
  oldPrice: number;
  newPrice: number;
  expiresAt: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar: string;
  category: "General" | "Academic" | "Housing" | "Events" | "Memes";
  upvotes: number;
  comments: Comment[];
  createdAt: string;
}

export interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  upvotes: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  type: "Full-time" | "Part-time" | "Internship" | "Remote";
  salary?: string;
  location: string;
  description: string;
  requirements: string[];
  postedAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  university: string;
  avatar: string;
  bio: string;
  year: number;
  major: string;
  savedItems: number;
  myListings: number;
}

// ============================================================
// MOCK DATA
// ============================================================

export const currentUser: UserProfile = {
  name: "Lazizbek",
  email: "lazizbek@rtu.lv",
  university: "Riga Technical University",
  avatar: "",
  bio: "Computer Science student passionate about web development and startups.",
  year: 3,
  major: "Computer Science",
  savedItems: 12,
  myListings: 3,
};

export const scheduleClasses: ScheduleClass[] = [
  {
    id: "1",
    subject: "Data Structures & Algorithms",
    professor: "Dr. K. Ozols",
    time: "08:30",
    endTime: "10:00",
    location: "Room 201, Building A",
    day: "Monday",
    cancelled: false,
    color: "bg-blue-500",
  },
  {
    id: "2",
    subject: "Web Technologies",
    professor: "Prof. M. Berzins",
    time: "10:30",
    endTime: "12:00",
    location: "Lab 105, Building C",
    day: "Monday",
    cancelled: false,
    color: "bg-emerald-500",
  },
  {
    id: "3",
    subject: "Linear Algebra",
    professor: "Dr. A. Liepina",
    time: "14:00",
    endTime: "15:30",
    location: "Room 302, Building B",
    day: "Monday",
    cancelled: true,
    color: "bg-purple-500",
  },
  {
    id: "4",
    subject: "Operating Systems",
    professor: "Prof. J. Kalns",
    time: "08:30",
    endTime: "10:00",
    location: "Room 401, Building A",
    day: "Tuesday",
    cancelled: false,
    color: "bg-orange-500",
  },
  {
    id: "5",
    subject: "Database Systems",
    professor: "Dr. I. Vitols",
    time: "12:00",
    endTime: "13:30",
    location: "Lab 203, Building C",
    day: "Tuesday",
    cancelled: false,
    color: "bg-pink-500",
  },
  {
    id: "6",
    subject: "Software Engineering",
    professor: "Prof. R. Skuja",
    time: "10:30",
    endTime: "12:00",
    location: "Room 101, Building A",
    day: "Wednesday",
    cancelled: false,
    color: "bg-cyan-500",
  },
  {
    id: "7",
    subject: "Data Structures & Algorithms",
    professor: "Dr. K. Ozols",
    time: "14:00",
    endTime: "15:30",
    location: "Lab 105, Building C",
    day: "Wednesday",
    cancelled: false,
    color: "bg-blue-500",
  },
  {
    id: "8",
    subject: "Web Technologies",
    professor: "Prof. M. Berzins",
    time: "08:30",
    endTime: "10:00",
    location: "Lab 105, Building C",
    day: "Thursday",
    cancelled: false,
    color: "bg-emerald-500",
  },
  {
    id: "9",
    subject: "Linear Algebra",
    professor: "Dr. A. Liepina",
    time: "12:00",
    endTime: "13:30",
    location: "Room 302, Building B",
    day: "Thursday",
    cancelled: false,
    color: "bg-purple-500",
  },
  {
    id: "10",
    subject: "Operating Systems",
    professor: "Prof. J. Kalns",
    time: "10:30",
    endTime: "12:00",
    location: "Room 401, Building A",
    day: "Friday",
    cancelled: false,
    color: "bg-orange-500",
  },
  {
    id: "11",
    subject: "Software Engineering",
    professor: "Prof. R. Skuja",
    time: "14:00",
    endTime: "15:30",
    location: "Room 101, Building A",
    day: "Friday",
    cancelled: false,
    color: "bg-cyan-500",
  },
];

export const housingListings: HousingListing[] = [
  {
    id: "1",
    title: "Cozy Studio Near RTU Campus",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
    price: 320,
    location: "Kipsala, Riga",
    city: "Riga",
    university: "RTU",
    rooms: 1,
    area: 28,
    tags: ["RTU only", "Furnished"],
    verified: true,
    description:
      "Beautiful studio apartment just 5 minutes walk from RTU campus. Fully furnished with modern kitchen and bathroom. Perfect for a student looking for a quiet place to study.",
    amenities: ["WiFi", "Washing Machine", "Kitchen", "Heating", "Balcony"],
    contactName: "Anna K.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "2 days ago",
  },
  {
    id: "2",
    title: "Shared Apartment — 2 Rooms Available",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
    price: 210,
    location: "Centre, Riga",
    city: "Riga",
    university: "Any",
    rooms: 2,
    area: 65,
    tags: ["Shared", "Centre"],
    verified: true,
    description:
      "Looking for 2 roommates to share a spacious 3-bedroom apartment in the city centre. Close to tram stops and all major universities.",
    amenities: ["WiFi", "Dishwasher", "Washing Machine", "Kitchen", "Parking"],
    contactName: "Maris P.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "5 days ago",
  },
  {
    id: "3",
    title: "Modern 1-Bedroom in Agenskalns",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
    price: 380,
    location: "Agenskalns, Riga",
    city: "Riga",
    university: "Any",
    rooms: 1,
    area: 42,
    tags: ["New Building", "Pets OK"],
    verified: false,
    description:
      "Newly renovated apartment in a quiet neighbourhood. Modern appliances, large windows, great natural light. Bus stop 2 minutes away.",
    amenities: ["WiFi", "Elevator", "Kitchen", "Heating", "Storage"],
    contactName: "Janis L.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "1 week ago",
  },
  {
    id: "4",
    title: "Budget Room in Purvciems",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop",
    price: 150,
    location: "Purvciems, Riga",
    city: "Riga",
    university: "RTU",
    rooms: 1,
    area: 14,
    tags: ["Budget", "RTU only"],
    verified: true,
    description:
      "Affordable single room in shared flat. Good transport connections to RTU. Shared kitchen and bathroom. Bills included.",
    amenities: ["WiFi", "Kitchen", "Heating"],
    contactName: "Kristaps B.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "3 days ago",
  },
  {
    id: "5",
    title: "Luxury Apartment with River View",
    image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=600&h=400&fit=crop",
    price: 550,
    location: "Kipsala, Riga",
    city: "Riga",
    university: "RTU",
    rooms: 2,
    area: 75,
    tags: ["Premium", "River View"],
    verified: true,
    description:
      "Stunning 2-bedroom apartment with panoramic views of the Daugava river. High-end finishes, fully equipped kitchen. Walking distance to RTU.",
    amenities: ["WiFi", "Dishwasher", "Washing Machine", "Gym", "Parking", "Balcony"],
    contactName: "Elena S.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "1 day ago",
  },
  {
    id: "6",
    title: "Student Dorm-Style Room in Imanta",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop",
    price: 130,
    location: "Imanta, Riga",
    city: "Riga",
    university: "LU",
    rooms: 1,
    area: 12,
    tags: ["LU only", "Budget"],
    verified: false,
    description:
      "Simple room close to the University of Latvia Tornakalns campus. Shared facilities, quiet environment. Perfect for focused students.",
    amenities: ["WiFi", "Kitchen", "Laundry Room"],
    contactName: "Liga M.",
    contactPhone: "+371 2X XXX XXX",
    postedAt: "4 days ago",
  },
];

export const discounts: Discount[] = [
  {
    id: "1",
    product: "Organic Milk 1L",
    image: "🥛",
    store: "Rimi",
    category: "Dairy",
    discountPercent: 30,
    oldPrice: 1.89,
    newPrice: 1.32,
    expiresAt: "Mar 28",
  },
  {
    id: "2",
    product: "Whole Grain Bread",
    image: "🍞",
    store: "Maxima",
    category: "Food",
    discountPercent: 25,
    oldPrice: 1.49,
    newPrice: 1.12,
    expiresAt: "Mar 27",
  },
  {
    id: "3",
    product: "Orange Juice 1L",
    image: "🍊",
    store: "Rimi",
    category: "Drinks",
    discountPercent: 40,
    oldPrice: 2.29,
    newPrice: 1.37,
    expiresAt: "Mar 26",
  },
  {
    id: "4",
    product: "Chicken Breast 500g",
    image: "🍗",
    store: "Maxima",
    category: "Food",
    discountPercent: 35,
    oldPrice: 4.99,
    newPrice: 3.24,
    expiresAt: "Mar 29",
  },
  {
    id: "5",
    product: "Greek Yoghurt 400g",
    image: "🥄",
    store: "Lidl",
    category: "Dairy",
    discountPercent: 20,
    oldPrice: 2.19,
    newPrice: 1.75,
    expiresAt: "Mar 30",
  },
  {
    id: "6",
    product: "Potato Chips 200g",
    image: "🥔",
    store: "Rimi",
    category: "Snacks",
    discountPercent: 50,
    oldPrice: 2.49,
    newPrice: 1.25,
    expiresAt: "Mar 26",
  },
  {
    id: "7",
    product: "Sparkling Water 6-pack",
    image: "💧",
    store: "Maxima",
    category: "Drinks",
    discountPercent: 30,
    oldPrice: 3.59,
    newPrice: 2.51,
    expiresAt: "Mar 31",
  },
  {
    id: "8",
    product: "Shampoo 400ml",
    image: "🧴",
    store: "Lidl",
    category: "Hygiene",
    discountPercent: 45,
    oldPrice: 3.99,
    newPrice: 2.19,
    expiresAt: "Apr 2",
  },
  {
    id: "9",
    product: "Pasta 500g",
    image: "🍝",
    store: "Rimi",
    category: "Food",
    discountPercent: 20,
    oldPrice: 1.29,
    newPrice: 1.03,
    expiresAt: "Mar 28",
  },
  {
    id: "10",
    product: "Chocolate Bar 100g",
    image: "🍫",
    store: "Maxima",
    category: "Snacks",
    discountPercent: 33,
    oldPrice: 1.49,
    newPrice: 1.0,
    expiresAt: "Mar 27",
  },
  {
    id: "11",
    product: "Bananas 1kg",
    image: "🍌",
    store: "Lidl",
    category: "Food",
    discountPercent: 25,
    oldPrice: 1.59,
    newPrice: 1.19,
    expiresAt: "Mar 26",
  },
  {
    id: "12",
    product: "Energy Drink 250ml",
    image: "⚡",
    store: "Rimi",
    category: "Drinks",
    discountPercent: 30,
    oldPrice: 1.69,
    newPrice: 1.18,
    expiresAt: "Mar 30",
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: "1",
    title: "Best study spots in Riga?",
    content:
      "I'm looking for quiet places to study other than the library. Any suggestions? Bonus points if they have good coffee and WiFi. I've tried a few cafes in the centre but they tend to get noisy in the afternoon.",
    author: "StudyGuru99",
    authorAvatar: "",
    category: "General",
    upvotes: 42,
    comments: [
      {
        id: "c1",
        author: "CafeHunter",
        authorAvatar: "",
        content: "Try Rocket Bean Roastery on Miera street. Great vibes and quiet corners!",
        createdAt: "2 hours ago",
        upvotes: 15,
      },
      {
        id: "c2",
        author: "NightOwl",
        authorAvatar: "",
        content: "The National Library is open until late and has amazing study rooms.",
        createdAt: "1 hour ago",
        upvotes: 8,
      },
      {
        id: "c3",
        author: "BookWorm",
        authorAvatar: "",
        content: "ISMA library is underrated — almost always empty.",
        createdAt: "30 min ago",
        upvotes: 5,
      },
    ],
    createdAt: "3 hours ago",
  },
  {
    id: "2",
    title: "RTU exam schedule changed — check the portal!",
    content:
      "Just got a notification that the exam schedule for the spring semester has been updated. Make sure to check the RTU student portal ASAP. Some exams have been moved to different dates and rooms.",
    author: "RTU_Admin_Unofficial",
    authorAvatar: "",
    category: "Academic",
    upvotes: 87,
    comments: [
      {
        id: "c4",
        author: "PanicMode",
        authorAvatar: "",
        content: "Bruh my algorithms exam moved to 2 days earlier. Thanks for the heads up!",
        createdAt: "5 hours ago",
        upvotes: 23,
      },
    ],
    createdAt: "6 hours ago",
  },
  {
    id: "3",
    title: "Looking for a roommate in Kipsala area",
    content:
      "I have a 2-bedroom apartment and looking for someone to share the rent. 200 EUR/month including utilities. Close to RTU, 10 min walk. Must be clean and quiet. No parties on weekdays please!",
    author: "QuietRoomie",
    authorAvatar: "",
    category: "Housing",
    upvotes: 31,
    comments: [
      {
        id: "c5",
        author: "NewInTown",
        authorAvatar: "",
        content: "DM sent! I'm a 2nd year IT student, very quiet and tidy.",
        createdAt: "1 day ago",
        upvotes: 2,
      },
    ],
    createdAt: "1 day ago",
  },
  {
    id: "4",
    title: "Free pizza at the student union event this Friday!",
    content:
      "The Student Union is hosting a mixer this Friday at 6PM in Building A lobby. Free pizza, drinks, and some cool giveaways. Great way to meet other students. Everyone is welcome!",
    author: "EventsTeam",
    authorAvatar: "",
    category: "Events",
    upvotes: 156,
    comments: [
      {
        id: "c6",
        author: "PizzaLover",
        authorAvatar: "",
        content: "You had me at free pizza. I'll be there!",
        createdAt: "12 hours ago",
        upvotes: 45,
      },
      {
        id: "c7",
        author: "Introvert123",
        authorAvatar: "",
        content: "Do we need to sign up somewhere or just show up?",
        createdAt: "10 hours ago",
        upvotes: 12,
      },
    ],
    createdAt: "14 hours ago",
  },
  {
    id: "5",
    title: "When the professor says 'this won't be on the exam'",
    content:
      "And then it's literally the first question on the exam. Every. Single. Time. Can we start a support group for this?",
    author: "ExamSurvivor",
    authorAvatar: "",
    category: "Memes",
    upvotes: 234,
    comments: [
      {
        id: "c8",
        author: "TrustNoOne",
        authorAvatar: "",
        content: "The biggest lie in academia 😭",
        createdAt: "5 hours ago",
        upvotes: 67,
      },
    ],
    createdAt: "8 hours ago",
  },
  {
    id: "6",
    title: "Tips for the Linear Algebra final?",
    content:
      "The exam is next week and I'm struggling with eigenvalues and diagonalization. Has anyone taken Dr. Liepina's exam before? What topics should I focus on? Any good YouTube channels for learning LA?",
    author: "MathAnxiety",
    authorAvatar: "",
    category: "Academic",
    upvotes: 28,
    comments: [
      {
        id: "c9",
        author: "MathWhiz",
        authorAvatar: "",
        content:
          "3Blue1Brown's Essence of Linear Algebra is a game changer. Watch it before anything else.",
        createdAt: "3 hours ago",
        upvotes: 19,
      },
      {
        id: "c10",
        author: "SeniorStudent",
        authorAvatar: "",
        content:
          "Focus on eigenvalues, matrix decomposition, and vector spaces. Dr. Liepina loves proof questions.",
        createdAt: "2 hours ago",
        upvotes: 11,
      },
    ],
    createdAt: "4 hours ago",
  },
];

export const jobs: Job[] = [
  {
    id: "1",
    title: "Junior Frontend Developer",
    company: "Accenture Latvia",
    logo: "A",
    type: "Internship",
    salary: "800 - 1200 EUR/mo",
    location: "Riga",
    description:
      "Join our team to build modern web applications using React and TypeScript. Great opportunity for students.",
    requirements: ["React/Next.js", "TypeScript", "Git", "English B2+"],
    postedAt: "2 days ago",
  },
  {
    id: "2",
    title: "Data Analyst Intern",
    company: "Swedbank",
    logo: "S",
    type: "Internship",
    salary: "700 - 1000 EUR/mo",
    location: "Riga",
    description:
      "Work with our data team to analyze customer insights and build dashboards using Python and SQL.",
    requirements: ["Python", "SQL", "Excel", "Statistics basics"],
    postedAt: "1 week ago",
  },
  {
    id: "3",
    title: "Part-Time Barista",
    company: "Rocket Bean Roastery",
    logo: "R",
    type: "Part-time",
    salary: "6 EUR/hr",
    location: "Riga",
    description:
      "Looking for a friendly and energetic person to join our cafe team. Flexible hours, perfect for students.",
    requirements: ["Customer service", "Latvian or English", "Available weekends"],
    postedAt: "3 days ago",
  },
  {
    id: "4",
    title: "UX/UI Designer",
    company: "Printful",
    logo: "P",
    type: "Full-time",
    salary: "1500 - 2200 EUR/mo",
    location: "Riga",
    description:
      "Design intuitive user experiences for our e-commerce platform. Work closely with product and engineering teams.",
    requirements: ["Figma", "User Research", "Prototyping", "Portfolio required"],
    postedAt: "5 days ago",
  },
  {
    id: "5",
    title: "Freelance Translator (EN/LV)",
    company: "Tilde",
    logo: "T",
    type: "Remote",
    salary: "15 EUR/hr",
    location: "Remote",
    description:
      "Translate technical documents and marketing materials between English and Latvian. Flexible schedule.",
    requirements: ["Native Latvian", "English C1+", "Attention to detail"],
    postedAt: "1 day ago",
  },
  {
    id: "6",
    title: "QA Tester",
    company: "TestDevLab",
    logo: "TD",
    type: "Part-time",
    salary: "10 EUR/hr",
    location: "Riga",
    description:
      "Test web and mobile applications, write bug reports, and help improve software quality.",
    requirements: ["Analytical thinking", "Basic programming", "English B2+"],
    postedAt: "4 days ago",
  },
];

// Helper to get today's classes
export function getTodayClasses(): ScheduleClass[] {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = days[new Date().getDay()];
  return scheduleClasses.filter((c) => c.day === today);
}

// Stats
export const stats = {
  newListings: 12,
  openJobs: 24,
  upcomingEvents: 3,
};
