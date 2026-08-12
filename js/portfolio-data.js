/**
 * Centralized Portfolio Data Configuration
 * Edit this file or use the Live Customizer drawer in the browser to update portfolio content.
 */
const portfolioData = {
  personalInfo: {
    name: "Keshav Maheshwari",
    role: "AI/ML Engineer | Data Science Enthusiast",
    availability: "Open to AI/ML Internships",
    location: "Mathura, India (Open to Remote)",
    bio: "B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning. Passionate about building AI-driven solutions, exploring Data Science, developing intelligent applications, and solving real-world problems through technology.",
    email: "your-email@gmail.com",
    phone: "",
    resumeUrl: "#",
    socialLinks: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      twitter: "",
      email: "mailto:your-email@gmail.com"
    },
    typingTitles: [
      "AI/ML Engineer",
      "Data Science Enthusiast",
      "Python Developer",
      "Full-Stack Developer"
    ]
  },

  stats: [
    { label: "AI/ML Projects", value: "2+", icon: "code" },
    { label: "Projects Completed", value: "5+", icon: "rocket" },
    { label: "Technologies Learned", value: "15+", icon: "users" },
    { label: "GitHub Contributions", value: "50+", icon: "git-commit" }
  ],

    skills: [
    { name: "Python", level: 92, category: "backend", icon: "🐍" },
    { name: "Machine Learning", level: 85, category: "ai", icon: "🤖" },
    { name: "Deep Learning", level: 80, category: "ai", icon: "🧠" },
    { name: "Data Science", level: 85, category: "ai", icon: "📊" },
    { name: "PyTorch", level: 80, category: "ai", icon: "🔥" },
    { name: "NLP & Transformers", level: 82, category: "ai", icon: "💬" },
    { name: "Pandas & NumPy", level: 85, category: "tools", icon: "📈" },
    { name: "SQL & Databases", level: 80, category: "backend", icon: "🗄️" },
    { name: "HTML / CSS / JavaScript", level: 85, category: "frontend", icon: "🌐" },
    { name: "Flask / FastAPI", level: 85, category: "backend", icon: "⚡" },
    { name: "Git & GitHub", level: 85, category: "tools", icon: "🛠️" },
    { name: "Cloud Technologies", level: 70, category: "devops", icon: "☁️" }
  ],

  projects: [
    {
      id: "p1",
      title: "AuraFolio",
      subtitle: "AI Resume Portfolio Generator",
      category: "web",
      image: "assets/project1.jpg",
      description: "AI-powered resume and portfolio generator using Gemini API that converts user information into professional websites.",
      fullDescription: "AuraFolio uses Generative AI to analyze resume data, structure information using JSON, and automatically generate customizable portfolio websites with modern templates.",
      tags: ["Python", "Gemini API", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/keshav-maheshwari01/AuraFolio",

      /* =========================================================================
       * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
       * 1. Change liveUrl below from "#" to your live website URL (e.g. "https://aurafolio.demo.com")
       * 2. Set liveAvailable: true
       * ========================================================================= */
      liveUrl: "#",
      liveAvailable: false,

      highlights: [
        "AI based portfolio generation",
        "Dynamic HTML generation",
        "Customizable templates"
      ]
    },
    {
      id: "p2",
      title: "Fake News Detection AI",
      subtitle: "NLP Classification System",
      category: "cloud",
      image: "assets/project2.jpg",
      description: "Deep learning based fake news detection system using transformer models.",
      fullDescription: "Built an NLP pipeline using DeBERTa transformer model with semantic embeddings and FAISS retrieval for detecting misinformation.",
      tags: ["Python", "PyTorch", "Transformers", "FAISS", "NLP"],
      githubUrl: "https://github.com/keshav-maheshwari01/FAKE-NEWS-DETECTION-AI-",

      /* =========================================================================
       * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
       * 1. Change liveUrl below from "#" to your live website URL (e.g. "https://fake-news.demo.com")
       * 2. Set liveAvailable: true
       * ========================================================================= */
      liveUrl: "#",
      liveAvailable: false,

      highlights: [
        "Transformer based classification",
        "Semantic search using embeddings",
        "FastAPI deployment"
      ]
    },
    {
      id: "p3",
      title: "🌿 AgroVerse — Merged & Upgraded",
      subtitle: "AI-Powered Smart Farming Platform",
      category: "web",
      image: "assets/project3.jpg",
      description: "A full-stack Flask web application designed for Indian farmers with AI-based crop assistance, real-time weather insights, and smart agriculture solutions.",
      fullDescription: "AgroVerse is an integrated smart farming platform that helps farmers make better decisions using Artificial Intelligence and real-time data.",
      tags: ["Python", "Flask", "ResNet-50", "Groq AI", "LLaMA-3.1", "Machine Learning", "Agriculture"],
      githubUrl: "https://github.com/keshav-maheshwari01/Agroverse",

      /* =========================================================================
       * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
       * 1. Change liveUrl below from "#" to your live website URL (e.g. "https://agroverse.demo.com")
       * 2. Set liveAvailable: true
       * ========================================================================= */
      liveUrl: "#",
      liveAvailable: false,

      highlights: [
        "AI plant disease detection using ResNet-50 + TTA",
        "AgroBot chatbot powered by Groq LLaMA-3.1",
        "Live weather dashboard and mandi price tracking",
        "Crop management and farming marketplace",
        "Farm machinery rental finder"
      ]
    }
  ],

  experience: [
    {
      role: "Lead Full-Stack Engineer",
      company: "Apex Tech Labs",
      period: "2023 - Present",
      location: "San Francisco, CA",
      description: "Architected micro-frontend systems and mentored junior developers. Spearheaded the integration of generative AI features across core client platforms.",
      achievements: [
        "Boosted application performance scores by 40% using SSR and asset optimizations",
        "Led a cross-functional team of 8 engineers building enterprise SaaS solutions",
        "Introduced automated E2E testing pipelines reducing regression bugs by 65%"
      ]
    },
    {
      role: "Senior Software Engineer",
      company: "Innovate Digital",
      period: "2021 - 2023",
      location: "Remote",
      description: "Developed real-time web applications using React, Node.js, and Redis. Built high-traffic REST APIs handling over 5 million daily requests.",
      achievements: [
        "Designed real-time collaborative workspace tools with WebSockets",
        "Migrated legacy monolithic database to distributed PostgreSQL clusters",
        "Achieved 99.99% uptime for payment processor integration"
      ]
    },
    {
      role: "Frontend Developer",
      company: "Creative Byte Studio",
      period: "2019 - 2021",
      location: "Austin, TX",
      description: "Crafted interactive web experiences, custom animations, and responsive web apps for Fortune 500 brands.",
      achievements: [
        "Won Best UI Design award for interactive client marketing showcase",
        "Built responsive design system used across 12 client products"
      ]
    }
  ],

  education: [
    {
      degree: "B.S. in Computer Science",
      institution: "University of California, Berkeley",
      period: "2015 - 2019",
      details: "Specialized in Software Engineering and Distributed Systems. Graduated with Honors."
    }
  ],

  testimonials: [
    {
      quote: "Alex is an extraordinary developer who combines technical mastery with an eye for exceptional design. Our product launch was a massive success thanks to their leadership.",
      author: "Sarah Jenkins",
      title: "VP of Product, Apex Tech Labs"
    },
    {
      quote: "Working with Alex was seamless. They delivered scalable code, clear documentation, and exceeded all our expectations ahead of schedule.",
      author: "Marcus Vance",
      title: "CTO, Innovate Digital"
    }
  ]
};
