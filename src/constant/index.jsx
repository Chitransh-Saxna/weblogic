import logo from "../assets/logo.png"
import { FaWifi, FaSatelliteDish, FaMusic, FaServer, FaShieldAlt, FaPhoneVolume } from "react-icons/fa";

// Navbar
export const navbarData = {
  // Contact Information
  contactInfo: {
    phone: "(888) 4000-2424",
    email: "support@domain.tld"
  },

  // Social Media Links
  socialLinks: [
    {
      id: 1,
      name: "Facebook",
      icon: "facebook",
      url: "#",
      color: "#1877f2"
    },
    {
      id: 2,
      name: "Twitter/X",
      icon: "twitter",
      url: "#",
      color: "#000000"
    },
    {
      id: 3,
      name: "Instagram",
      icon: "instagram",
      url: "#",
      color: "#e4405f"
    },
    {
      id: 4,
      name: "YouTube",
      icon: "youtube",
      url: "#",
      color: "#ff0000"
    }
  ],

  // Company Logo
  logo: {
    image: logo,
  },

  // Navigation Menu Items
  navigationItems: [
    {
      id: 1,
      title: "Homepage",
      url: "/",
      hasDropdown: true,
      dropdownItems: []
    },
    {
      id: 2,
      title: "About us",
      url: "/about",
      hasDropdown: false
    },
    {
      id: 3,
      title: "Services",
      url: "/services",
      hasDropdown: true,
      dropdownItems: []
    },
    {
      id: 4,
      title: "Contact us",
      url: "/contact",
      hasDropdown: false
    },
    {
      id: 5,
      title: "Pages",
      url: "/pages",
      hasDropdown: true,
      dropdownItems: []
    }
  ],

  // CTA Button
  ctaButton: {
    text: "Subscribe now",
    url: "/subscribe",
    bgColor: "#f59e0b", // Orange/Yellow color
    textColor: "#ffffff"
  }
};


// Hero
export const heroData = {
  // Video source details (just path & type)
  backgroundVideo: {
    src: "/src/assets/banner-bg.mp4",
    type: "video/mp4"
  },

  // Main textual content only
  content: {
    mainHeading: {
      line1: "Experience Lightning-",
      line2: "Fast Internet Every Day"
    },
    subtitle: "Stay connected with ultra-speed fiber designed for streaming, gaming, and working from home.",
    ctaButtons: [
      {
        id: 1,
        text: "Contact Us",
        url: "/contact",
        type: "primary"
      },
      {
        id: 2,
        text: "Discover more",
        url: "/services",
        type: "secondary"
      }
    ]
  }
};


export const contactData = {
  mainText: "Have a question? Call us right now",
  supportInfo: [
    {
      id: 1,
      label: "CUSTOMER SUPPORT",
      phoneNumber: "(888) 186-8382",
    },
    {
      id: 2,
      label: "CUSTOMER SUPPORT",
      phoneNumber: "(888) 186-8382",
    },
  ],
};

//// Constants Data - You can move this to src/constant/index.jsx
export const pageData = {
  hero: {
    tagline: "WHO WE ARE",
    heading: {
      line1: "Empowering Your World",
      line2: "With Fast Reliable Internet"
    },
    description: "Est sem tempor libero eros fames integer tellus consectetur facilisi. Porttitor et dui nascetur vestibulum odio. Conubia enim praesent vivamus ipsum adipiscing lobortis pellentesque auctor fames magna.",
    image: {
      src: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Happy family using internet"
    },
    featureBox: {
      title: "Secure Network & Ultra Fast",
      description: "Nunc sodales vitae luctus facilisi per arcu hac maximus sapien massa dis"
    },
    uptimeBadge: {
      topText: "GUARANTEE STAY CONNECTED",
      percentage: "99%",
      bottomText: "UPTIME"
    },
    happyClients: {
      count: "10,000+",
      label: "Happy Client",
      avatars: [
        { color: "from-blue-400 to-blue-600" },
        { color: "from-pink-400 to-pink-600" },
        { color: "from-green-400 to-green-600" },
        { color: "from-yellow-400 to-yellow-600" }
      ]
    }
  },
  services: {
    tagline: "What we offer",
    heading: {
      line1: "Fast, Reliable, and Affordable",
      line2: "Internet Solutions"
    },
    description: "Magnis ridiculus vel metus libero dis hac tristique. Si volutpat tellus ipsum eros leo accumsan hac bibendum.",
    button: "Discover more"
  },
  serviceCards: [
    {
      icon: "Wifi",
      title: "High-Speed Internet",
      description: "Lightning-fast internet speeds up to 1000 Mbps for seamless browsing, streaming, and gaming experience.",
      button: "Learn More"
    },
    {
      icon: "Shield",
      title: "Secure Network",
      description: "Advanced security protocols and encrypted connections to keep your data safe and protected online.",
      button: "Get Started"
    },
    {
      icon: "Zap",
      title: "24/7 Support",
      description: "Round-the-clock customer support with technical assistance whenever you need help with your connection.",
      button: "Contact Us"
    }
  ]
};
// src/constent/index.js

export const serviceData = [
  {
    icon: <FaWifi size={30} />,
    title: "Internet Service",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
  {
    icon: <FaSatelliteDish size={30} />,
    title: "Satellite TV",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
  {
    icon: <FaMusic size={30} />,
    title: "Streamtainment",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
  {
    icon: <FaServer size={30} />,
    title: "Cloud Storage",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
  {
    icon: <FaShieldAlt size={30} />,
    title: "VPN Services",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
  {
    icon: <FaPhoneVolume size={30} />,
    title: "VOIP",
    description: "Curabitur porta libero sed placerat nunc nisl nam sapien gravida tortor tempus",
    button: "Learn more",
  },
];




export const whyChooseUsData = {
  section: {
    tagline: "WHY CHOOSE US",
    heading: {
      line1: "The Smarter Choice for",
      line2: "Home and Business Internet"
    },
    button: {
      text: "Learn more",
      className: "bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
    },
    image: {
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1926&q=80",
      alt: "Professional man with laptop representing reliable internet service"
    }
  },

  rightContent: {
    heading: "Experience Speed, Service, and Satisfaction with Fiberion",
    description: "Nulla venenatis lacus vel urna tincidunt accumsan odio hendrerit eleifend aliquet sociosqu. Est accumsan quam at phasellus blandit justo dignissim tempor amet faucibus tellus.",

    features: [
      {
        id: 1,
        title: "Fiber Reliability",
        description: "Molestie integer proin justo consequat maximus etiam class",
        icon: "fiber",
        bgColor: "bg-white",
        iconBg: "bg-yellow-500"
      },
      {
        id: 2,
        title: "Secure Connection",
        description: "Molestie integer proin justo consequat maximus etiam class",
        icon: "security",
        bgColor: "bg-purple-600",
        iconBg: "bg-yellow-500",
        textColor: "text-white"
      },
      {
        id: 3,
        title: "Business-Ready",
        description: "Molestie integer proin justo consequat maximus etiam class",
        icon: "business",
        bgColor: "bg-white",
        iconBg: "bg-yellow-500"
      },
      {
        id: 4,
        title: "24/7 Support",
        description: "Molestie integer proin justo consequat maximus etiam class",
        icon: "support",
        bgColor: "bg-white",
        iconBg: "bg-yellow-500"
      }
    ]
  }
};


// Footer Data Object
export const footerData = {
  // Company Information
  companyInfo: {
    logo: logo,
    description: "Empowering homes and businesses with ultra-speed fiber connectivity—only at Fiberion.",
    customerSupport: {
      text: "CUSTOMER SUPPORT",
      phone: "(888) 4000-2424"
    }
  },

  // Footer Links
  footerLinks: {
    product: {
      title: "Product",
      links: [
        { text: "Internet Plans", url: "#" },
        { text: "Business Solutions", url: "#" },
        { text: "Residential Services", url: "#" },
        { text: "Fiber Coverage Map", url: "#" },
        { text: "Equipment & Installation", url: "#" },
        { text: "Network Status", url: "#" }
      ]
    },
    support: {
      title: "Support",
      links: [
        { text: "Help Center", url: "#" },
        { text: "Contact Support", url: "#" },
        { text: "Billing & Payments", url: "#" },
        { text: "Live Chat Support", url: "#" }
      ]
    },
    company: {
      title: "Company",
      links: [
        { text: "About Fiberion", url: "#" },
        { text: "Careers", url: "#" },
        { text: "Press & Media", url: "#" },
        { text: "Privacy Policy", url: "#" },
        { text: "Terms of Service", url: "#" }
      ]
    }
  },


  // Social Media Links
  socialLinks: [
    { id: 1, icon: 'facebook', url: '#', name: 'Facebook', bgColor: 'bg-blue-600' },
    { id: 2, icon: 'twitter', url: '#', name: 'Twitter', bgColor: 'bg-sky-400' },
    { id: 3, icon: 'instagram', url: '#', name: 'Instagram', bgColor: 'bg-pink-500' },
    { id: 4, icon: 'youtube', url: '#', name: 'YouTube', bgColor: 'bg-red-600' },
  ],
  // Copyright
  copyright: {
    year: "2025",
    company: "Fiberion",
    rights: "All rights reserved.",
    credits: "Present by MoxCreative"
  }
};