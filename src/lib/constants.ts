// App constants

export const SITE_CONFIG = {
  name: "Meghana Chiramani",
  description: "Master's in Computer Science student at University of Bridgeport | Full-stack Developer | Cloud Computing Enthusiast",
  url: "https://meghanachiramani.com",
  ogImage: "/images/meghana/og-image.png",
  links: {
    email: "meghanachiramani.700@gmail.com",
    github: "https://github.com/meghanachiramani",
    linkedin: "https://www.linkedin.com/in/meghana-chiramani-2b613917b/",
    phone: "+1 3108678346"
  }
};

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const ANIMATION_VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  },
  fadeDown: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  }
};