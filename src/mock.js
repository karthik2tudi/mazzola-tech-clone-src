// Mock data for Akhona Services clone
import {
  Cloud, Shield, Network, Code2, Server, Globe, Bot, Wrench,
  Phone, Mail, Clock, MapPin, Handshake, FileText, Settings, TrendingUp, Headphones
} from "lucide-react";

export const companyInfo = {
  name: "Akhona Services, LLC",
  tagline: "One Call Does It All",
  phone: "012.012.1122",
  phoneRaw: "0120121122",
  email: "info@akhonaservices.com",
  hours: "Monday – Friday, 8:00 AM – 5:00 PM EST",
  location: "Cleveland, OH · Tri-County Area",
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Our Team", path: "/our-team" },
  { label: "Reviews", path: "/reviews" },
  { label: "Careers", path: "/careers" },
  { label: "Schedule", path: "/schedule" },
  { label: "Contact Us", path: "/contact" },
];

export const stats = [
  { value: "150+", label: "Active Clients" },
  { value: "40+", label: "Active Vendors" },
  { value: "<5", label: "Minute Avg Response Time" },
  { value: "99%", label: "Success Rate" },
  { value: "25+", label: "Years Combined Engineering Experience" },
  { value: "24/7/365", label: "Live Support" },
];

export const services = [
  {
    id: "managed-it",
    icon: Wrench,
    title: "Managed IT Services",
    short: "Day-to-day IT, updates, security & backups.",
    description:
      "Let us handle your day-to-day IT needs, including software updates, network security, backup solutions, and more. We'll work with you to create a customized plan for your business needs and budget.",
    accent: "from-orange-500 to-amber-500",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud",
    short: "Storage, backup, and cloud computing.",
    description:
      "We offer a variety of cloud-based solutions, including cloud storage, cloud backup, and cloud computing services. Our experts help you determine which cloud solutions are right for your business and help you migrate with zero downtime.",
    accent: "from-cyan-500 to-sky-500",
  },
  {
    id: "network",
    icon: Network,
    title: "Network & Internet",
    short: "Fast, resilient connectivity.",
    description:
      "We provide comprehensive network solutions to ensure your business is always connected and running fast and smoothly. Our services include network design and implementation, security, maintenance, and support.",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "software",
    icon: Code2,
    title: "Software",
    short: "Productivity and business software.",
    description:
      "Our team helps you find software solutions to streamline your business processes and increase efficiency. We support productivity software, accounting software, CRMs, and tailored business apps.",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "cybersecurity",
    icon: Shield,
    title: "Cybersecurity",
    short: "Protect your business from threats.",
    description:
      "Protect your business from cyber threats with our cybersecurity services. Our experts identify potential security risks and implement security measures to keep your business safe — from endpoint hardening to SOC-level monitoring.",
    accent: "from-rose-500 to-orange-500",
  },
  {
    id: "infrastructure",
    icon: Server,
    title: "Infrastructure",
    short: "Hardware, data centers & more.",
    description:
      "We offer various infrastructure services, including hardware installation and maintenance, data center design and implementation, cabling, and more. Build a reliable and scalable foundation for growth.",
    accent: "from-blue-500 to-indigo-500",
  },
  {
    id: "website",
    icon: Globe,
    title: "Website & Marketing",
    short: "Websites that work. Basic SEO too.",
    description:
      "We design and maintain professional business websites that look great and work reliably. From refreshes and new builds to updates, hosting coordination, and basic SEO, we keep your site current, secure, and easy to manage.",
    accent: "from-pink-500 to-orange-500",
  },
  {
    id: "ai",
    icon: Bot,
    title: "Artificial Intelligence",
    short: "Chatbots, LLMs, automation.",
    description:
      "We create, support, manage, and consult on advanced AI solutions. From custom AI chatbots and LLMs to AI automation and AGI readiness — helping businesses leverage the latest AI tech to enhance efficiency and drive growth.",
    accent: "from-purple-500 to-cyan-500",
  },
  {
    id: "additional",
    icon: Settings,
    title: "Additional",
    short: "Cable, construction & security cameras.",
    description:
      "Specialized services including structured cabling, construction for data centers and offices, and security camera systems designed and installed by our experts.",
    accent: "from-amber-500 to-orange-600",
  },
];

export const processSteps = [
  { icon: Handshake, title: "Kickoff Meeting", text: "A free meeting to learn about your business, challenges, and goals — no cookie-cutter solutions." },
  { icon: FileText, title: "Proposal", text: "A clear proposal with recommendations and pricing. We adjust until the plan makes sense for you." },
  { icon: Settings, title: "Implementation", text: "We set up the right tools and solutions quickly, keeping downtime to a minimum." },
  { icon: TrendingUp, title: "Recommendations", text: "As you grow, we suggest improvements to keep your IT running efficiently." },
  { icon: Headphones, title: "Ongoing Support", text: "Continuous support and updates. A trusted IT partner whenever you need us." },
];

export const commercialReviews = [
  { name: "Ayla Gencer", title: "Founder — AyInspire", text: "I love working with Akhona Services! Communication is always fast, timely and full of information and advice without pressure. I feel I am in good hands with this team and valued as a customer. I would recommend Mike and his team to anyone who has tech needs." },
  { name: "Carrie Edwards", title: "The Creative Design Group — Sr. Interior Designer", text: "Imagine my delight to find that the owner of the company in my new venture has such a fantastic IT support in Mike Mazzola! Mike is very knowledgeable, helpful, and patient. He has helped myself and new coworkers to maximize our business productivity." },
  { name: "Lisa D. Summers", title: "Attorney at Law — Mentor, OH", text: "Mike is very skilled and his prices are reasonable. He has cleaned up my personal computer and gotten it running efficiently for me at a very affordable price. I highly recommend him!" },
  { name: "Marc G.", title: "The Osborne Group — Mentor, OH", text: "Mike is very personable, interacts well with clients, and understands what service means. He cost-effectively and successfully assisted me with some tricky hardware issues in a pinch." },
  { name: "Tom & Rita Martin", title: "Chardon Coin Exchange — Chardon, OH", text: "Mike has helped us immensely with several computer/printer/software problems over the past few years. He is very knowledgeable and always explains things in laymen's terms." },
  { name: "Danius Silgalis", title: "Product Manager — Volk Optical", text: "Mike is truly an exceptional IT guy. His talents extend much broader than IT. He has helped our Volk Team significantly at Trade Shows and other company events." },
  { name: "Amy J.", title: "Operations Manager — Junior League of Cleveland", text: "Mike and his team are very easy to work with. They are very responsive and knowledgeable. Everything works great and was all done for a competitive price." },
  { name: "Anirudh Ashok", title: "Engineer — Volk Optic Inc.", text: "Extremely customer-focused and flexible to help at different hours, Mike and his team are always my first choice for any hardware and software needs — Windows, Mac, or iOS." },
];

export const residentialReviews = [
  { name: "Manual Kelly", location: "Geneva, OH", text: "Mike, thank you for the quick response and expert evaluation of my old computer. And keeping me from throwing money at an all but obsolete desktop. I really appreciate your help!" },
  { name: "Robin & Ted Gould", location: "Mentor, OH", text: "We were struggling with the WiFi at our home. Mike troubleshot it and suggested new equipment with several price ranges. He was effective and knowledgeable!" },
  { name: "Dario Blazevic", location: "Painesville, OH", text: "Mike's attributes are very knowledgeable. He helped me fix my business computer and saved me a lot of money and time. I highly recommend Akhona Services!" },
  { name: "Brian McFaul", location: "Hambden, OH", text: "All of my iPhone contacts disappeared. After calling Mike, he was able to get all of my contacts back after one day of troubleshooting!" },
  { name: "Mac & Rachel Phelan", location: "Burton, OH", text: "During our move into a new house, Akhona Services helped us with the new internet connection and WiFi setup. Mike was fast, efficient, and excellent to work with." },
  { name: "Joey Fodor", location: "Hambden, OH", text: "I contacted Akhona Services regarding setting up a new TV & XBox. Mike had everything up and running in under an hour. He also recommended a hard wire to improve speed." },
];

export const team = [
  { name: "Michael Mazzola", role: "Founder & Lead Engineer", bio: "15+ years in IT. Passionate about solving complex problems with simple, reliable solutions." },
  { name: "Alex Carter", role: "Senior Network Engineer", bio: "CCNP-certified. Specializes in enterprise networking, VLANs, and secure WAN design." },
  { name: "Priya Shah", role: "Cybersecurity Lead", bio: "CISSP. Designs defense-in-depth strategies and incident response playbooks." },
  { name: "Jordan Reeves", role: "Cloud Architect", bio: "AWS & Azure certified. Migrates legacy workloads to cost-efficient cloud platforms." },
  { name: "Emily Tran", role: "AI & Automation Engineer", bio: "Builds custom LLM copilots, RAG systems and automation pipelines for SMBs." },
  { name: "Marcus Lee", role: "Client Success Manager", bio: "Your main point of contact — makes sure every ticket lands smoothly and quickly." },
];

export const contactInfo = [
  { icon: Phone, label: "Phone Number", value: "(440) 742-1083", href: "tel:4407421083" },
  { icon: Mail, label: "Email Address", value: "contact@mazzolatech.com", href: "mailto:contact@mazzolatech.com" },
  { icon: Clock, label: "Business Hours", value: "Mon – Fri, 8:00 AM – 5:00 PM EST" },
  { icon: MapPin, label: "Service Area", value: "Cleveland, OH — Tri-County Area" },
];

export const images = {
  heroNetwork: "https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=srgb&fm=jpg&q=85",
  cables: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85",
  cloud: "https://images.unsplash.com/photo-1667984390535-6d03cff0b11a?crop=entropy&cs=srgb&fm=jpg&q=85",
  cyberTeal: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=srgb&fm=jpg&q=85",
  cyberLaptop: "https://images.unsplash.com/photo-1548092372-0d1bd40894a3?crop=entropy&cs=srgb&fm=jpg&q=85",
  dataCenter: "https://images.unsplash.com/photo-1580106815433-a5b1d1d53d85?crop=entropy&cs=srgb&fm=jpg&q=85",
  blueCables: "https://images.unsplash.com/photo-1683322499436-f4383dd59f5a?crop=entropy&cs=srgb&fm=jpg&q=85",
  teamWorking: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=srgb&fm=jpg&q=85",
  proDesk: "https://images.unsplash.com/photo-1551434678-e076c223a692?crop=entropy&cs=srgb&fm=jpg&q=85",
  serverRack: "https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=srgb&fm=jpg&q=85",
};
