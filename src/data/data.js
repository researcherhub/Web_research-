import { Users, FileText, TrendingUp, Shield } from 'lucide-react'


export const navbarOptions = [
  {
    name: "Features",
    link: "/features",
  },
  {
    name: "How it works",
    link: "/how-it-works",
  },
  {
    name: "About",
    link: "/about",
  },
  { 
    name: "Contact",
    link: "/contact",
  },
]

export const stats = [
  { number: "500+", label: "Active Researchers" },
  { number: "50+", label: "Institutions" },
  { number: "1000+", label: "Research Posts" },
  { number: "20+", label: "Fields of Study" }
];

export const features = [
  {
    icon: Users,
    title: "Connect & Collaborate",
    description: "Network with researchers across Nigeria, discover colleagues in your field, and build meaningful professional relationships."
  },
  {
    icon: FileText,
    title: "Share Your Research",
    description: "Publish blog posts, share progress updates, and showcase your ongoing work to the research community in real-time."
  },
  {
    icon: TrendingUp,
    title: "Gain Visibility",
    description: "Increase the impact of your research with a dedicated platform designed specifically for Nigerian researchers."
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "Build trust with verified researcher profiles linked to recognized Nigerian institutions and universities."
  }
];


export const testimonials = [
  {
    name: "Dr. Adebayo Okonkwo",
    role: "Environmental Science",
    institution: "University of Lagos",
    quote: "Researcher Hub has transformed how I share my coastal erosion research. The platform makes collaboration effortless.",
    avatar: "AO"
  },
  {
    name: "Prof. Chinwe Okeke",
    role: "Agricultural Science",
    institution: "University of Nigeria, Nsukka",
    quote: "Finally, a space where Nigerian researchers can connect and share knowledge. The blogging feature is invaluable.",
    avatar: "CO"
  },
  {
    name: "Dr. Ibrahim Musa",
    role: "Public Health",
    institution: "Ahmadu Bello University",
    quote: "The networking capabilities have helped me find collaborators I never would have discovered otherwise.",
    avatar: "IM"
  }
];