// ============================================================
//  content.ts: EVERYTHING on the site comes from this file.
//  To update the site, edit the text below and save.
//  To add a new item, copy an existing { ... } block, paste it
//  right after (keep the comma between blocks), and change it.
// ============================================================

export const site = {
  name: "Miles Johnson",
  // Short line shown in browser tabs and link previews
  title: "Miles Johnson | Software Engineer, AI Builder & Founder | NC A&T",
  // Shown under your name in Google results (keep it under ~160 characters)
  description:
    "Miles Johnson is a Computer Science student at North Carolina A&T, an incoming Apple capstone intern, co-founder of AutonomIQ, and a hackathon-winning AI builder.",
  // Words people might search to find you
  keywords: [
    "Miles Johnson", "Miles Chance Johnson", "Miles Johnson NC A&T", "North Carolina A&T computer science",
    "software engineer", "AI developer", "cybersecurity", "AutonomIQ", "Operating System clothing", "OS//TEMPO",
    "PitchPad", "ScholarSync", "Kairos", "Apple intern", "HBCU", "Greensboro NC", "USA Taekwondo",
  ],
  // Google Search Console verification code (leave "" until you have one)
  googleVerification: "",
  url: "https://www.milesjohnson.site",
  location: "Greensboro, NC",
  // Your headshot lives at /public/me.jpg. Swap the file to change it.
  photo: "/me.jpg",
  resume: "/Miles-Johnson-Resume.pdf",
  // Picture of page 1 of the resume, shown in the Resume section near the top.
  // When you swap the PDF, ask Claude to regenerate this image too.
  resumePreview: "/resume-preview.jpg",
  resumeUpdated: "Dec 2026",
};

export const hero = {
  status: "Incoming Capstone Intern @ Apple",
  headline: ["I build software,", "secure systems,", "and businesses."],
  intro:
    "CS student at North Carolina A&T and co-founder of AutonomIQ, a voice AI startup. I ship AI products at hackathons, have triaged real threats in CrowdStrike, and run a streetwear brand on the side.",
  roles: ["Software Engineer", "Security Ops", "AI Builder", "Founder"],
};

export const stats = [
  { value: "3.68", label: "GPA, CS @ NC A&T" },
  { value: "1st", label: "Lenovo Hackathon" },
  { value: "30+", label: "security alerts triaged weekly" },
  { value: "2x", label: "USA Taekwondo National Team" },
];

export const links = {
  email: "miles.chance.johnson@gmail.com",
  linkedin: "https://www.linkedin.com/in/miles-c-johnson11",
  github: "https://github.com/Bebop1023",
  // Add a Calendly (or similar) link here to show a "Book a call" button
  booking: "",
};

// ---------- CONTACT (closing section) ----------
export const contact = {
  headline: "Let’s work",
  accent: "together.",
  blurb:
    "I’m interning at Apple in Summer 2027, and I’m always glad to hear from recruiters, founders, and fellow builders. My inbox is open.",
  signoff: "Thanks for stopping by.",
};

export const about = {
  paragraphs: [
    "I'm a Computer Science student at North Carolina A&T (Class of 2029) who likes being useful in more than one room. That has meant tuning CrowdStrike detections for client environments, wiring an LLM into a product at 3 a.m. during a hackathon, and closing deals for my startup.",
    "I'm staying broad on purpose: software engineering, security, AI, and business all feed each other. Building my own companies taught me to ship and sell. Working in security taught me how things break. Competing on the USA Taekwondo National Team taught me how to keep showing up.",
  ],
  // Chips shown under the About text
  focus: ["Full-stack development", "Applied AI / LLMs", "Security operations", "Fintech", "Entrepreneurship"],
};

export const skills = [
  { group: "Languages", items: ["C++20 / C++17", "Python", "Java", "TypeScript", "JavaScript"] },
  { group: "Systems Programming", items: ["Linux / POSIX", "fork, execvp, waitpid", "Signals", "Pipes", "File descriptors", "I/O redirection", "Memory debugging"] },
  { group: "Security & Testing", items: ["libFuzzer", "AddressSanitizer", "End-to-end tests", "GitHub Actions CI", "CrowdStrike Falcon", "Zscaler ZIA / ZPA / ZDX", "Qualys"] },
  { group: "Infrastructure", items: ["Windows endpoints (GPO, RMM, MDM)", "Okta / IdP migration", "Make.com", "Git/GitHub"] },
  { group: "Application & AI", items: ["React", "Next.js", "FastAPI / Flask", "REST APIs", "Postgres", "Claude Code", "Codex", "OpenAI API", "Claude API", "Vapi"] },
];

export const experience = [
  {
    role: "Incoming Capstone Intern",
    org: "Apple",
    link: "https://www.apple.com",
    dates: "Summer 2027",
    points: [
      "Joining Apple as a capstone intern in Summer 2027.",
    ],
    tags: ["Apple"],
  },
  {
    role: "Cyber & Security Operations Intern",
    org: "Ridge IT Cyber",
    link: "https://ridgeit.com",
    dates: "May 2026 – Aug 2026",
    points: [
      "Triaged 30+ endpoint and identity alerts weekly in CrowdStrike, spotting recurring benign patterns and applying exclusion rules that cut false-positive volume across 500+ managed client devices.",
      "Onboarded 2 client environments onto CrowdStrike Falcon end to end: tenant provisioning, sensor deployment via GPO, RMM, and MDM, prevention policy tuning, and migration off legacy EDR tools.",
      "Completed Zscaler zero trust training (ZIA, ZPA, ZDX) and documented configuration changes supporting policy reviews, IdP migration, and version profile management across client environments.",
    ],
    tags: ["CrowdStrike", "Zscaler", "Qualys", "Okta"],
  },
];

export const projects = [
  {
    name: "Kairos",
    award: "1st Place",
    event: "HackNCAT 10.0 · Cisco Track · Team project",
    date: "Nov 2026",
    summary:
      "An AI security platform that covers all 3 of the challenge's mission areas in one system: bots and password-guessing attacks on logins, phishing and impersonation aimed at people (including manipulative messages written by an AI), and prompt injection and data leaks targeting a company's own AI agents. It links separate warning signs into one incident, stops dangerous AI actions automatically, and leaves the big decisions to a human.",
    points: [
      "My role on a 4-person team: AI lead and pitch lead. I built all 3 detectors (Login Guard, Comms Guard, and the prompt-injection scanner) plus the red team that attacks the system to prove the defenses hold. Login Guard never flags someone as a bot just for using a password manager or screen reader.",
      "Code, not AI, scores every event from 0 to 100 and links related signals into one incident: three Medium warnings (45, 50, 55) become one Critical incident at 85. Responses scale with the risk (watch, slow, challenge, block), and a held message can be released if it was a false alarm.",
      "During our live presentation, the whole audience attacked it from their phones: password guessing, fake boss wire requests, and tricking the finance AI. Each incident maps to MITRE ATT&CK and ATLAS, an AI analyst explains what happened but can't take action, and every decision goes into a tamper-evident audit log.",
      "An Agent Firewall checks every AI action before it runs through 5 layers (injection scan, intent check, scope policy, taint tracking, leak protection), and a human approves anything disruptive from their phone.",
      "Benchmarked against 48 prompt-injection attacks with 0 breaches: only 1 got past the first scan (all 48 do without Kairos), and the firewall's other layers still stopped it. 0 false positives across 148 normal logins, messages, and emails, with 0.13 ms added per scan.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "Supabase", "Claude API", "Playwright"],
    image: "/projects/kairos.jpg",
    // imageLink: clicking the picture opens this (shows a play button); barText: label in the fake browser bar
    imageLink: "https://drive.google.com/file/d/1nrw_L16RRDPCNq53_RieYXPr12vjngUq/view",
    barText: "kairos · demo video",
    video: "",
    link: "https://drive.google.com/file/d/1nrw_L16RRDPCNq53_RieYXPr12vjngUq/view", // demo video
    linkLabel: "Watch demo",
    // link2: an optional second button on the card ("" = hidden)
    link2: "https://www.canva.com/d/MtlVWLthiZml64-",
    link2Label: "View presentation",
    // link3: an optional third button ("" = hidden)
    link3: "https://github.com/SWEthan098/HackNCAT-10.0",
    link3Label: "View code",
  },
  {
    name: "Mini Shell",
    award: "",
    event: "Personal Project",
    date: "Oct 2026",
    summary:
      "A Unix shell written from scratch in C++20 on raw POSIX system calls, with pipelines, output redirection, built-ins, and Ctrl+C handling.",
    points: [
      "Built on fork, execvp, waitpid, pipe, dup2, open, and signal, supporting pipelines, output redirection, built-ins (cd, exit), and Ctrl+C.",
      "Fuzz-tested the command parser with libFuzzer and AddressSanitizer across 5.5M+ inputs with zero crashes, and proved the harness works by planting a parser bug it caught within seconds.",
      "Automated GitHub Actions CI that builds the shell, runs 15 end-to-end tests, reruns them under AddressSanitizer with leak detection, and fuzzes the parser on every push.",
    ],
    stack: ["C++20", "POSIX", "libFuzzer", "AddressSanitizer", "GitHub Actions"],
    image: "/projects/mini-shell.jpg",
    imageLink: "",
    barText: "",
    // video: a short silent screen recording that plays on the card ("" = just show the image)
    video: "/projects/mini-shell.mp4",
    link: "https://github.com/Bebop1023/mini-shell",
    linkLabel: "View code",
    link2: "",
    link2Label: "",
    link3: "",
    link3Label: "",
  },
  {
    name: "Lululemon Mirror Revival",
    award: "",
    event: "Personal Project · Built with Isys",
    date: "Dec 2026",
    summary:
      "Lululemon stopped supporting its Mirror, leaving a lot of $1,000 fitness mirrors as expensive wall decor. Isys and I brought one back without replacing a single part: we flashed its original Android board with Glassworks and connected it to a Home Assistant server we built on a spare computer. Now it's a smart mirror that shows the time, weather and a home dashboard, knows when you walk up, takes voice commands, and controls the smart devices in the house.",
    points: [
      "Went software-only instead of the hardware swap most guides use (pulling the board for a Raspberry Pi), so every original part stayed and the Mirror can still go back to stock.",
      "Opened it up and identified the board (MIR63A0, Qualcomm MSM8916, Android 6.0.1), then ran an nmap scan showing SSH, ADB and telnet all closed, which confirmed flashing was the only way in.",
      "Flashed the board over fastboot with Glassworks' browser installer, choosing the reversible install and confirming the chip read as MSM8916 before writing anything.",
      "Deployed Home Assistant OS in a VirtualBox VM with bridged networking as the always-on hub, then set up the dashboard, presence detection, a voice assistant and smart device control.",
    ],
    stack: ["Home Assistant", "Android", "Linux", "nmap", "fastboot", "VirtualBox", "Networking"],
    image: "/projects/lululemon-mirror.jpg",
    imageLink: "",
    barText: "lululemon mirror · revived",
    video: "/projects/lululemon-mirror.mp4",
    link: "",
    linkLabel: "",
    link2: "",
    link2Label: "",
    link3: "",
    link3Label: "",
  },
  {
    name: "PitchPad",
    award: "1st Place",
    event: "NC A&T Hackathon · Lenovo",
    date: "Mar 2026",
    summary:
      "AI pitch studio that turns a business idea into a structured pitch deck in under 5 minutes, then coaches your delivery in real time.",
    points: [
      "Integrated Claude's API to generate pitch deck content and slide formatting from user-submitted ideas.",
      "Built a real-time voice coach with GPT-4o and Whisper that scores pacing, clarity, and confidence.",
      "Architected 12+ REST APIs with JWT auth for multi-user decks, coaching sessions, and live slide generation.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "Claude API", "GPT-4o", "Whisper"],
    // image: a screenshot in /public/projects. Leave "" to show a styled placeholder.
    image: "/projects/pitchpad.jpg",
    imageLink: "",
    barText: "",
    video: "",
    link: "https://pitchpadapp.vercel.app/", // live site, demo video, or repo
    linkLabel: "Live site",
    link2: "",
    link2Label: "",
    link3: "",
    link3Label: "",
  },
  {
    name: "ScholarSync",
    award: "3rd Place",
    event: "Bank of America Codeathon",
    date: "Apr 2026",
    summary:
      "Financial wellness platform that puts a student's expenses, scholarships, GPA, and career plan in one dashboard, with a voice AI advisor.",
    points: [
      "Consolidated 5+ student pain points into a single full-stack dashboard.",
      "Engineered a voice-enabled advisor (Whisper, GPT-4o, TTS) delivering personalized budgeting and career guidance.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "GPT-4o", "Whisper", "TTS"],
    image: "/projects/scholarsync.jpg",
    imageLink: "",
    barText: "",
    video: "",
    link: "https://drive.google.com/file/d/1jsFEkGU76KKBRjbuFwS28nbNsvKoC7Lx/view", // demo video
    linkLabel: "Watch demo",
    link2: "",
    link2Label: "",
    link3: "",
    link3Label: "",
  },
  {
    name: "Heart Care AI",
    award: "",
    event: "NC A&T Hackathon · Medtronic",
    date: "Nov 2025",
    summary:
      "AI medical site that translates and simplifies cardiac documents into 100+ languages, with gamified education to keep patients engaged.",
    points: [
      "Built LLM-powered translation and simplification of cardiac documents in 100+ languages.",
      "Designed a quiz and reward engine projected to boost patient engagement 30–40%.",
      "Engineered Supabase auth and real-time dashboards for secure patient monitoring.",
    ],
    stack: ["Python", "Flask", "FastAPI", "JavaScript", "OpenAI", "Supabase"],
    image: "",
    imageLink: "",
    barText: "",
    video: "",
    link: "",
    linkLabel: "",
    link2: "",
    link2Label: "",
    link3: "",
    link3Label: "",
  },
];

// ---------- STARTUP (featured "Founder" section) ----------
export const startup = {
  name: "AutonomIQ",
  role: "Co-Founder · Product Lead",
  since: "2026",
  tagline: "Every call answered. Every opportunity captured.",
  description:
    "AutonomIQ is my startup. Local service businesses lose jobs every time a call goes to voicemail, so we built an AI receptionist that picks up 24/7, answers questions, recovers missed calls, and books the appointment on the spot.",
  highlights: [
    "Own the product build for an AI voice receptionist sold to local trade businesses, shipped on Vapi, Make, Twilio, and Google Calendar.",
    "Found a silent failure in a vendor calendar integration that had never been OAuth-connected, then rebuilt booking, availability, and live transfer as custom routed tools verified on live end-to-end calls.",
    "Directed compliance and launch setup: LLC filing, Twilio A2P brand registration, two-party-consent recording disclosures, and per-client data isolation.",
  ],
  stack: ["Vapi", "Make.com", "Twilio", "Google Calendar", "LLMs"],
  link: "https://autonomiq.llc",
  cta: "Visit autonomiq.llc",
  // The example call shown on the right side of the card
  demoCall: [
    { who: "caller", text: "Hey, my garage door won't close and I leave for work at 7." },
    { who: "ai", text: "Sorry about that! I have a technician open tomorrow at 6:15 AM. Want me to lock that in?" },
    { who: "caller", text: "Yes, please." },
    { who: "ai", text: "Done. You'll get a text confirmation in a moment." },
  ],
};

// ---------- OTHER VENTURES (smaller cards under the startup) ----------
export const ventures = [
  {
    name: "Operating System",
    role: "Founder · Creative Director",
    tagline: "Independent streetwear, self-funded from day one.",
    description:
      "My clothing brand. I handle design, production, drops, and marketing. Our first drop sold out, and every dollar since has been reinvested into the next release.",
    stack: ["Brand", "Shopify", "Marketing", "Operations"],
    link: "https://osworldd.com",
    cta: "Visit osworldd.com",
    // Photos in /public/os, shown in a scrollable strip (same format as the Taekwondo photos)
    photos: [
      { src: "/os/01-running-the-business.jpg", alt: "Miles in an OS beanie working on his laptop next to a label printer", caption: "Running the business", size: "tall" },
      { src: "/os/02-drop-lineup.jpg", alt: "OS beanies in four colors and OS//TEMPO shorts", caption: "The drop: beanies + OS//TEMPO shorts", size: "tall" },
      { src: "/os/03-on-the-run.jpg", alt: "Runner in OS shorts passing a museum", caption: "OS//TEMPO on the move", size: "tall" },
      { src: "/os/04-lookbook.jpg", alt: "Models wearing OS//TEMPO shorts on wooden steps", caption: "Lookbook shoot", size: "tall" },
      { src: "/os/05-tempo-shorts.jpg", alt: "OS//TEMPO shorts laid on packaged inventory", caption: "OS//TEMPO shorts", size: "tall" },
      { src: "/os/06-orders-shipped.jpg", alt: "A pile of packed OS orders ready to ship", caption: "Orders out the door", size: "tall" },
    ],
  },
];

// ---------- TAEKWONDO ----------
// Photos live in /public/tkd and show in a scrollable strip, in this order.
// size sets the slide width: "wide" or "big" (landscape), "tall" (portrait), or "" (medium).
// position (optional): which part of the photo to keep in frame, e.g. "center 20%".
export const athletics = {
  title: "Discipline, on the mat.",
  intro: [
    "Long before hackathons, there was the mat. Taekwondo taught me the habits I bring to everything else: show up, put in the reps, take the loss, and come back sharper.",
    "It took me to a #1 U.S. ranking, international competition, 11 national medals (4 gold), and two selections to the USA Taekwondo National Team.",
  ],
  achievements: [
    { year: "#1", title: "Former #1 U.S. Ranking", detail: "Ranked first in the country" },
    { year: "11x", title: "National Medalist", detail: "4 gold medals at the national level" },
    { year: "2x", title: "USA Taekwondo National Team", detail: "Represented Team USA internationally" },
    { year: "2023", title: "Gold, USA Taekwondo Team Trials", detail: "National team qualifier" },
    { year: "2024", title: "Bronze, Costa Rica President's Cup", detail: "World Taekwondo G2 ranking event · Heredia, Costa Rica" },
    { year: "2024", title: "Gold, AAU Junior Olympic Games (Team Trials)", detail: "Won to make the 2024 AAU Senior National Team · Greensboro, NC" },
  ],
  photos: [
    { src: "/tkd/kick-nationals.jpg", alt: "Miles landing a kick on his way to gold at East Regionals", caption: "East Regionals gold", size: "big", position: "" },
    { src: "/tkd/costa-rica-match.jpg", alt: "Miles competing in Costa Rica", caption: "Costa Rica President's Cup", size: "tall", position: "" },
    { src: "/tkd/team-usa-uniform.jpg", alt: "Team USA uniform and black belt embroidered with Miles Johnson", caption: "Team USA kit", size: "tall", position: "" },
    { src: "/tkd/trials-gold.jpg", alt: "Miles with his coaches after winning gold at USA Taekwondo Team Trials", caption: "Team Trials gold, 2023", size: "big", position: "" },
    { src: "/tkd/costa-rica-podium.jpg", alt: "Miles on the podium in Costa Rica", caption: "Podium, Costa Rica 2024", size: "", position: "center 40%" },
    { src: "/tkd/spin-kick.jpg", alt: "Miles throwing a spinning kick", caption: "Spinning hook kick", size: "", position: "" },
    { src: "/tkd/aau-jo-gold.jpg", alt: "Miles with his gold medal at the AAU Junior Olympic Games", caption: "AAU Junior Olympics gold, 2024", size: "wide", position: "center 18%" },
    { src: "/tkd/team-usa.jpg", alt: "Team USA holding the American flag", caption: "Team USA", size: "wide", position: "" },
    { src: "/tkd/aau-senior-team.jpg", alt: "2024 AAU Senior Team photo", caption: "2024 AAU Senior Team", size: "wide", position: "" },
  ],
};

export const leadership = [
  {
    role: "Secretary",
    org: "Claude Builder Club · NC A&T",
    dates: "Nov 2026 – Present",
    detail:
      "Build AI literacy hands-on with Claude and other AI tools, support members' programming projects, and manage scheduling and meeting notes for the club.",
  },
  {
    role: "Cyber Development SIG Lead",
    org: "ACM · NC A&T",
    dates: "Mar 2026 – Present",
    detail:
      "Lead a cybersecurity workshop each semester for roughly 50 ACM members (network security, endpoint protection, ethical hacking) and co-facilitate about 5 general meetings per term.",
  },
  {
    role: "Social Media Chair",
    org: "Project Renaissance · NC A&T",
    dates: "Aug 2025 – Present",
    detail:
      "Grow the organization's presence across platforms with campaigns that drive member engagement and event attendance.",
  },
];

// ---------- SERVICE PHOTOS (scrollable strips in the Leadership & Service section) ----------
// One strip per group. Photos live in /public/service. size: "wide" (landscape), "tall" (portrait), or "" (medium).
export const serviceGroups = [
  {
    org: "Project Renaissance",
    note: "Community service and member events",
    photos: [
      { src: "/service/01-tie-exchange.jpg", alt: "Miles and friends running The Tie Exchange donation table in the student union", caption: "The Tie Exchange donation drive", size: "tall" },
      { src: "/service/02-tie-exchange-bin.jpg", alt: "Collection bin filling up with donated ties", caption: "Ties coming in", size: "tall" },
      { src: "/service/03-build-night.jpg", alt: "Group of students giving thumbs up in a workshop", caption: "Build night with the team", size: "wide" },
    ],
  },
  {
    org: "ACM · NC A&T",
    note: "Events I helped plan and program",
    photos: [
      { src: "/service/04-acm-portfolio-night.jpg", alt: "Flyer for ACM Portfolio Night at NC A&T", caption: "Portfolio Night", size: "tall" },
      { src: "/service/05-acm-pitch-in-20.jpg", alt: "Flyer for ACM Pitch in 20 at NC A&T", caption: "Pitch in 20", size: "tall" },
    ],
  },
];

export const honors = [
  "Chancellor's List (Fall 2025)",
  "Aggie Merit Scholarship",
  "2x USA Taekwondo National Team, former #1 U.S. rank",
  "Member: ACM, Project Renaissance, Noble Brothers & Sisters, SpeakOut",
];
