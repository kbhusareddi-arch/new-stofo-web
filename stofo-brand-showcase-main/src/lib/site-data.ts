import campulseImage from "@/assets/campulse.jpg.asset.json";
import drivemeImage from "@/assets/driveme.jpg.asset.json";
import homeImage from "@/assets/stofo-home.jpg.asset.json";
import printingImage from "@/assets/3d-printing.jpg.asset.json";
import statusTagImage from "@/assets/status-tag.jpg.asset.json";
import vendingImage from "@/assets/smart-vending.jpg.asset.json";

export const siteImages = {
  home: homeImage.url,
  driveme: "/images/products/driveme-hero.jpg",
  drivemeOriginal: drivemeImage.url,
  statusTag: "/images/innovation-lab.jpg",
  statusTagOriginal: statusTagImage.url,
  smartVending: vendingImage.url,
  printing: printingImage.url,
  campulse: campulseImage.url,
};

export const products = [
  {
    name: "DriveMe",
    slug: "driveme",
    path: "/products/driveme",
    category: "Mobility technology / digital platform",
    summary:
      "A digital platform designed to simplify driving education by connecting learners and trainers through technology.",
    image: siteImages.driveme,
    imageAlt: "A learner driver and instructor in a car with the DriveMe mobile app on the dashboard",
    typingPhrases: [
      "Connecting learners and driving trainers seamlessly.",
      "Structured lesson scheduling and digital booking.",
      "Real-time session tracking and progress visibility.",
    ],
    overview:
      "DriveMe brings learners and trainers together through a digital platform for driving education. Instead of fragmented phone calls and paper schedules, learners can discover verified trainers, book lesson slots, and track every milestone in one place.",
    highlights: [
      "Learner and trainer platform",
      "Lesson scheduling",
      "Digital booking",
      "Lesson tracking",
      "Progress management",
    ],
    keyModules: [
      {
        title: "Smart Slot Booking",
        description:
          "Browse trainer availability, pick convenient pickup locations, and confirm sessions without manual back-and-forth.",
      },
      {
        title: "Structured Lesson Tracking",
        description:
          "Log completed driving hours, covered road skills, and trainer feedback after every practical session.",
      },
      {
        title: "Trainer Management Hub",
        description:
          "Give driving schools and independent instructors one unified view of daily schedules and learner readiness.",
      },
      {
        title: "Clear Progress Milestones",
        description:
          "Visual readiness indicators guide learners step by step from beginner fundamentals to test preparation.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Match & Schedule",
        description: "Learners select an area, compare trainers, and book preferred lesson times.",
      },
      {
        step: "02",
        title: "Drive & Track",
        description: "In-session check-ins record route duration, completed maneuvers, and notes.",
      },
      {
        step: "03",
        title: "Review & Progress",
        description: "Both learner and instructor review milestone readiness before advancing.",
      },
    ],
    specs: [
      { label: "Platform", value: "Mobile & Web Application" },
      { label: "Core Focus", value: "Driving Education & Mobility" },
      { label: "Users", value: "Learners, Trainers & Driving Schools" },
      { label: "Key Capability", value: "Digital Booking & Progress Tracking" },
    ],
    useCases: ["Driving Academies", "Independent Instructors", "First-Time Learners"],
    video: {
      src: "/videos/driveme.webm",
      title: "DriveMe Platform Walkthrough",
      caption: "See how DriveMe connects learner bookings, lesson tracking, and trainer workflows.",
      duration: "0:05",
    },
    gallery: [
      {
        src: siteImages.driveme,
        alt: "In-car driving session with DriveMe app",
        caption: "In-car learner & instructor session powered by DriveMe mobile scheduling",
      },
      {
        src: "/images/about-studio.jpg",
        alt: "DriveMe platform design and engineering workspace",
        caption: "Software interface engineering and mobile dashboard architecture",
      },
    ],
    popupBrief: {
      badge: "Mobility Platform Brief",
      headline: "DriveMe: Modernizing Driving Education",
      summary:
        "Built to replace informal scheduling with a structured digital platform connecting driving learners and trainers.",
      takeaways: [
        "Unified digital booking and slot management",
        "Session-by-session skill & progress visibility",
        "Designed for both individual trainers and driving schools",
      ],
    },
  },
  {
    name: "Status Tag",
    slug: "status-tag",
    path: "/products/status-tag",
    category: "IoT / connected technology",
    summary:
      "A smart tag-based technology product designed to provide status visibility and connected monitoring through intelligent hardware and software.",
    image: siteImages.statusTag,
    imageAlt: "Connected Status Tag IoT hardware module with illuminated status indicators",
    typingPhrases: [
      "Instant status visibility across connected physical assets.",
      "Compact smart tag hardware paired with live telemetry.",
      "Bridge physical spaces with real-time software alerts.",
    ],
    overview:
      "Status Tag explores status visibility and connected monitoring through smart tag-based hardware and software. Compact connected tags attach to rooms, equipment, or assets so teams always know operational state at a glance—both locally via indicator lights and remotely on a live dashboard.",
    highlights: [
      "Status visibility",
      "Connected monitoring",
      "Smart tag-based technology",
      "Hardware & cloud sync",
    ],
    keyModules: [
      {
        title: "Dual Local + Remote Signals",
        description:
          "High-contrast LED indicators communicate status on-site while syncing updates to web dashboards.",
      },
      {
        title: "Low-Power Tag Enclosure",
        description:
          "Compact custom-engineered housing designed to mount cleanly on equipment, doors, or lab tools.",
      },
      {
        title: "Event & State Logging",
        description:
          "Keep an accurate timeline of status transitions such as available, in-use, maintenance, or offline.",
      },
      {
        title: "Alert & API Integration",
        description:
          "Connect live tag state changes into internal facility dashboards and operational workflows.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Attach Tag",
        description: "Mount the compact Status Tag unit onto any asset, station, or workspace.",
      },
      {
        step: "02",
        title: "Broadcast State",
        description: "Tag sensors and toggles emit live state updates over wireless connectivity.",
      },
      {
        step: "03",
        title: "Monitor Anywhere",
        description: "Teams check real-time availability and status logs from any browser.",
      },
    ],
    specs: [
      { label: "Form Factor", value: "Compact Connected Smart Tag" },
      { label: "Domain", value: "IoT & Connected Monitoring" },
      { label: "Indicators", value: "Visual LEDs + Cloud Dashboard" },
      { label: "Architecture", value: "Embedded Hardware + Web Sync" },
    ],
    useCases: ["Equipment & Tool Rooms", "Shared Lab Workstations", "Facility Asset Tracking"],
    video: {
      src: "/videos/status-tag.webm",
      title: "Status Tag Hardware & Telemetry Demo",
      caption: "Explore how Status Tag combines embedded hardware signals with live cloud visibility.",
      duration: "0:05",
    },
    gallery: [
      {
        src: siteImages.statusTag,
        alt: "Status Tag precision hardware prototype",
        caption: "Precision connected enclosure with integrated PCB and dual-color status indicators",
      },
      {
        src: siteImages.statusTagOriginal,
        alt: "Portable tag and rugged field enclosure",
        caption: "Compact field tag pairing with protective transport enclosure",
      },
    ],
    popupBrief: {
      badge: "IoT Hardware Brief",
      headline: "Status Tag: Live Visibility for Physical Assets",
      summary:
        "A smart tag-based IoT solution uniting custom embedded hardware with real-time status monitoring software.",
      takeaways: [
        "At-a-glance physical status LEDs + remote dashboard",
        "Built for shared equipment, labs, and operational spaces",
        "End-to-end embedded firmware and cloud integration",
      ],
    },
    conceptVisual: true,
  },
  {
    name: "Smart Vending Machine",
    slug: "smart-vending",
    path: "/products/smart-vending",
    category: "IoT / smart automation",
    summary:
      "An intelligent automated vending solution combining smart hardware, digital interfaces and technology-driven management.",
    image: siteImages.smartVending,
    imageAlt: "A modern self-service Smart Vending Machine with digital touchscreen interface",
    typingPhrases: [
      "Automated self-service powered by connected hardware.",
      "Interactive touchscreen selection and digital management.",
      "Smart inventory monitoring for modern public spaces.",
    ],
    overview:
      "A connected vending concept bringing together smart hardware, digital interaction, and automation. Designed for campuses, offices, and transit hubs, it replaces mechanical coin-operated units with a responsive touchscreen interface and remote operational visibility.",
    highlights: [
      "Smart vending",
      "Digital interaction",
      "Automation",
      "Connected management",
    ],
    keyModules: [
      {
        title: "Interactive Touchscreen UI",
        description:
          "Browse product availability, nutritional or item details, and complete selections in seconds.",
      },
      {
        title: "Automated Dispensing Control",
        description:
          "Microcontroller-driven actuator control ensures reliable dispensing and sensor verification.",
      },
      {
        title: "Remote Stock Telemetry",
        description:
          "Operators track item levels and machine health remotely so restocking happens on time.",
      },
      {
        title: "Digital Payment Ready",
        description:
          "Designed around contactless card, QR, and cashless digital checkout workflows.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Select on Screen",
        description: "Users browse stocked items on the integrated digital touchscreen.",
      },
      {
        step: "02",
        title: "Tap & Dispense",
        description: "Cashless confirmation triggers automated hardware dispensing.",
      },
      {
        step: "03",
        title: "Sync Inventory",
        description: "Stock count and transaction telemetry update in the cloud dashboard.",
      },
    ],
    specs: [
      { label: "Category", value: "Smart Automation & IoT" },
      { label: "Interface", value: "Digital Touchscreen + Cashless Reader" },
      { label: "Hardware", value: "Automated Electro-Mechanical Unit" },
      { label: "Management", value: "Connected Telemetry Dashboard" },
    ],
    useCases: ["University Campuses", "Corporate Workspaces", "Public Transit Lobbies"],
    video: {
      src: "/videos/smart-vending.webm",
      title: "Smart Vending Automated Showcase",
      caption: "A closer look at STOFO’s touchscreen checkout and connected vending architecture.",
      duration: "0:05",
    },
    gallery: [
      {
        src: siteImages.smartVending,
        alt: "Smart Vending Machine in a modern lobby",
        caption: "Full-height smart vending unit with integrated display and contactless terminal",
      },
      {
        src: "/images/about-studio.jpg",
        alt: "Embedded control electronics and interface engineering",
        caption: "Controller hardware and software engineering behind the automated interface",
      },
    ],
    popupBrief: {
      badge: "Smart Automation Brief",
      headline: "Smart Vending: Connected Self-Service Retail",
      summary:
        "Combines electro-mechanical automation, touchscreen UX, and IoT telemetry into an intelligent vending experience.",
      takeaways: [
        "Responsive touchscreen interface & cashless flow",
        "Automated dispensing with connected hardware control",
        "Remote stock visibility for efficient operations",
      ],
    },
  },
  {
    name: "3D Printing",
    slug: "3d-printing",
    path: "/products/3d-printing",
    category: "Product design / rapid prototyping",
    summary:
      "Transforming digital designs into physical products through 3D printing, rapid prototyping and customized product development.",
    image: siteImages.printing,
    imageAlt: "A desktop 3D printer creating engineering prototypes in a workshop",
    typingPhrases: [
      "Turn digital CAD models into functional physical parts.",
      "Rapid hardware prototyping and custom enclosures.",
      "Iterate form, fit, and function in days instead of months.",
    ],
    overview:
      "Digital designs become physical prototypes through 3D printing and product development. From custom IoT enclosures and mechanical gears to tailored product models, STOFO uses additive manufacturing to validate ergonomics, tolerances, and assembly before production.",
    highlights: [
      "Rapid prototyping",
      "Engineering models",
      "Customized product development",
      "Functional enclosures",
    ],
    keyModules: [
      {
        title: "CAD-to-Part Fabrication",
        description:
          "Convert 3D engineering models directly into accurate physical components for hands-on testing.",
      },
      {
        title: "Custom Hardware Enclosures",
        description:
          "Design and print fitted housings for PCBs, sensors, displays, and connected prototypes.",
      },
      {
        title: "Mechanical Fit Testing",
        description:
          "Evaluate moving gears, brackets, and structural tolerances rapidly on the workbench.",
      },
      {
        title: "Low-Volume Customization",
        description:
          "Produce tailored physical parts and concept demos without expensive tooling upfront.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Model & Slice",
        description: "Prepare CAD geometry, wall tolerances, and material settings.",
      },
      {
        step: "02",
        title: "Fabricate Prototype",
        description: "Print structural parts, gears, and custom product housings.",
      },
      {
        step: "03",
        title: "Inspect & Iterate",
        description: "Measure fit with calipers, test assembly, and refine the next revision.",
      },
    ],
    specs: [
      { label: "Discipline", value: "Additive Manufacturing & Design" },
      { label: "Outputs", value: "Enclosures, Mechanical Parts & Models" },
      { label: "Integration", value: "Supports IoT & Hardware Builds" },
      { label: "Advantage", value: "Rapid Design-Test Iteration" },
    ],
    useCases: ["Hardware Startups", "IoT Device Enclosures", "Engineering Concept Models"],
    video: {
      src: "/videos/3d-printing.webm",
      title: "3D Printing & Rapid Prototyping Demo",
      caption: "From digital CAD geometry to precision physical engineering prototypes.",
      duration: "0:05",
    },
    gallery: [
      {
        src: siteImages.printing,
        alt: "Desktop 3D printer with blue and red printed gears and brackets",
        caption: "Functional gears, structural brackets, and housings printed for fit validation",
      },
      {
        src: "/images/about-studio.jpg",
        alt: "3D-printed product enclosures alongside electronics",
        caption: "Custom white prototype enclosures integrated with hardware electronics",
      },
    ],
    popupBrief: {
      badge: "Rapid Prototyping Brief",
      headline: "3D Printing: From CAD Concept to Physical Part",
      summary:
        "Fast, precision additive manufacturing for custom enclosures, mechanical prototypes, and tailored physical products.",
      takeaways: [
        "Bridges digital CAD design and physical hardware testing",
        "Custom enclosures tailored to embedded electronics",
        "Accelerates engineering validation and iteration cycles",
      ],
    },
  },
  {
    name: "Campulse",
    slug: "campulse",
    path: "/products/campulse",
    category: "Campus technology",
    summary:
      "A technology platform designed to bring campus experiences, information and digital services together through a connected ecosystem.",
    image: siteImages.campulse,
    imageAlt: "A mobile Campulse campus-services interface pictured in a university courtyard",
    typingPhrases: [
      "One connected digital ecosystem for campus life.",
      "Events, shuttles, dining, and campus updates unified.",
      "Designed around students, organizers, and campus services.",
    ],
    overview:
      "Campulse brings campus experiences, information, and digital services together in a connected ecosystem. Instead of scattering announcements, schedules, transit info, and student utilities across separate portals, Campulse unifies them into one fast, mobile-first companion.",
    highlights: [
      "Campus experiences",
      "Information",
      "Digital services",
      "Connected ecosystem",
    ],
    keyModules: [
      {
        title: "Unified Campus Feed",
        description:
          "Surface official notices, club activities, and academic updates in a single structured stream.",
      },
      {
        title: "Daily Services Hub",
        description:
          "Quick access to campus shuttle timings, dining menus, and essential facility information.",
      },
      {
        title: "Event & Community Discovery",
        description:
          "Help students find workshops, fests, and campus events happening across departments.",
      },
      {
        title: "Mobile-First Experience",
        description:
          "Built for quick on-the-go checks while walking between lectures and campus spaces.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Connect Services",
        description: "Bring schedules, announcements, and campus utilities into one platform.",
      },
      {
        step: "02",
        title: "Organize by Context",
        description: "Surface relevant events, transit, and dining info on clean mobile cards.",
      },
      {
        step: "03",
        title: "Engage Campus",
        description: "Keep students and campus communities informed and connected daily.",
      },
    ],
    specs: [
      { label: "Platform", value: "Mobile & Web Ecosystem" },
      { label: "Domain", value: "Campus Technology & Services" },
      { label: "Audience", value: "Students, Clubs & Campus Teams" },
      { label: "Core Value", value: "Unified Information & Discovery" },
    ],
    useCases: ["University Campuses", "Student Communities", "Campus Event Organizers"],
    video: {
      src: "/videos/campulse.webm",
      title: "Campulse Ecosystem Showcase",
      caption: "Explore how Campulse connects campus events, shuttles, and digital student services.",
      duration: "0:05",
    },
    gallery: [
      {
        src: siteImages.campulse,
        alt: "Campulse mobile app in a sunlit university courtyard",
        caption: "Mobile-first campus dashboard connecting daily services in one view",
      },
      {
        src: "/images/careers-collab.jpg",
        alt: "Students and product builders collaborating on campus tools",
        caption: "Collaborative student & engineering workflows shaping campus technology",
      },
    ],
    popupBrief: {
      badge: "Campus Ecosystem Brief",
      headline: "Campulse: Connected Digital Campus Life",
      summary:
        "Unifies campus information, events, transit, and student services into one streamlined digital experience.",
      takeaways: [
        "All-in-one campus companion for daily student life",
        "Events, announcements, shuttle & dining touchpoints",
        "Clean mobile-first interface built for fast discovery",
      ],
    },
  },
] as const;

export const services = [
  {
    title: "Web Application Development",
    description: "Digital platforms designed around real workflows, clear interactions, and practical outcomes.",
    icon: "web",
  },
  {
    title: "Mobile Application Development",
    description: "Mobile experiences that connect people to services, information, and useful tools.",
    icon: "mobile",
  },
  {
    title: "IoT & Embedded Systems",
    description: "Connected devices and embedded systems that bring software into the physical world.",
    icon: "iot",
  },
  {
    title: "Hardware Prototyping",
    description: "Early hardware concepts shaped into tangible prototypes for testing and iteration.",
    icon: "hardware",
  },
  {
    title: "Smart Automation Solutions",
    description: "Automation concepts that join connected devices, software, and practical processes.",
    icon: "automation",
  },
  {
    title: "UI/UX & Product Design",
    description: "Product experiences planned around people, context, and the problem being solved.",
    icon: "design",
  },
  {
    title: "API & Backend Development",
    description: "Application services and integrations that help digital products work together.",
    icon: "api",
  },
  {
    title: "3D Printing & Rapid Prototyping",
    description: "Physical models and prototypes that help teams explore form, fit, and function.",
    icon: "printing",
  },
] as const;

export const technologyGroups = [
  { title: "Software", items: ["React", "Next.js", "Flutter", "Java", "Node.js", "Python"] },
  {
    title: "IoT & hardware",
    items: ["ESP32", "Arduino", "Sensors", "Embedded systems", "MQTT", "Bluetooth", "Wi-Fi"],
  },
  {
    title: "Database & cloud",
    items: ["Firebase", "PostgreSQL", "MongoDB", "Cloud infrastructure"],
  },
  {
    title: "AI & innovation",
    items: ["Artificial intelligence", "Computer vision", "Automation", "Data intelligence"],
  },
] as const;

export const processSteps = [
  { number: "01", title: "Discover", description: "Understand the problem, user needs and requirements." },
  { number: "02", title: "Design", description: "Plan product architecture, experience and solution." },
  { number: "03", title: "Engineer", description: "Develop software, hardware and integrated systems." },
  { number: "04", title: "Test", description: "Validate functionality, reliability and usability." },
  { number: "05", title: "Launch", description: "Deploy, implement and continuously improve." },
] as const;

export const coreValues = [
  "Innovation",
  "Integrity",
  "Collaboration",
  "Engineering Excellence",
  "Customer Focus",
  "Continuous Learning",
] as const;

export function pageMeta(title: string, description: string) {
  const fullTitle = `${title} | STOFO Technologies`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
