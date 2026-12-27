/**
 * Portfolio Configuration for Manmohan Singh
 * Updated with Graphic Era (Deemed to be University), 2nd Semester,
 * Python/C/SQL/Web Dev, DSA/LeetCode/Codeforces progression, and personal links.
 */
export const profile = {
  name: "Manmohan Singh",
  shortHandle: "manxmohan",
  initials: "MS",
  role: "Computer Science Student | Aspiring Software Developer",
  heroIntro: "Building ideas into reality through code, creativity and continuous learning.",
  identityPhrases: [
    "Aspiring Software Developer",
    "C Programming Enthusiast",
    "Web Development Learner",
    "Technology Explorer",
  ],
  statusPill: "2nd Sem CS · Graphic Era (Deemed to be University)",
  tagline: "Working with Python, C, SQL & Web Dev — starting DSA on LeetCode & Codeforces.",
  bio: "I'm a 2nd-semester Computer Science student at Graphic Era (Deemed to be University), Dehradun, passionate about writing clean code, building practical web applications, and sharpening my problem-solving foundations.",

  photoUrl: "/profile.jpg",
  githubUsername: "manxmohan",
  githubExcludeKeywords: [],

  links: {
    email: "manmohan221@gmail.com",
    instagram: "https://instagram.com/manxmohan",
    instagramHandle: "@manxmohan",
    linkedin:
      "https://www.linkedin.com/qr/AQDe7LNmtBmWdw9I5uf7hPYE_Bdc56e7Qa4rAVVA4OyTMMREhbdoJq2q_q7WWIKQ-B3gNF7LH9iTKKyGCuxYEFOmvuGGiFaKEaU?trkCode=inapp",
    leetcode: "https://leetcode.com/", // Replace with your LeetCode profile URL (e.g. "https://leetcode.com/u/yourhandle/")
    codeforces: "https://codeforces.com/", // Replace with your Codeforces handle URL (e.g. "https://codeforces.com/profile/yourhandle")
    resume: "", // Optional: place resume.pdf in /public and set "/resume.pdf"
  },

  contactForm: {
    /**
     * Zero-backend form delivery (choose one, or leave empty for direct email draft):
     * 1. Web3Forms (free): Get an access key at https://web3forms.com for manmohan221@gmail.com
     * 2. Formspree (free): Create a form at https://formspree.io and paste its endpoint URL
     */
    web3formsAccessKey: "",
    formspreeEndpoint: "",
  },

  codingPlatforms: [
    {
      name: "LeetCode",
      stage: "Starting Practice",
      note: "Beginning structured DSA problems across arrays, strings, recursion, and hashing.",
      url: "https://leetcode.com/",
    },
    {
      name: "Codeforces",
      stage: "Starting Practice",
      note: "Exploring beginner Div. 4 & Div. 3 algorithmic logic and problem-solving speed.",
      url: "https://codeforces.com/",
    },
  ],

  navItems: [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Journey", href: "#journey" },
    { label: "Terminal", href: "#terminal" },
    { label: "GitHub", href: "#github" },
    { label: "Contact", href: "#contact" },
  ],

  rotatingFocus: [
    "python3 · c-lang · sql",
    "html · css · javascript",
    "starting dsa · leetcode",
    "codeforces · problem solving",
  ],

  about: {
    heading: "Curious thinker, steady coder, problem solver in progress",
    lead: "Building strong computer science fundamentals in my 2nd semester while turning curiosity into practical code.",
    pillars: [
      {
        title: "Python & C Core",
        description:
          "Working hands-on with both C (pointers, arrays, memory discipline) and Python (clean scripting, logic building, and rapid problem-solving).",
        icon: "cpu",
      },
      {
        title: "SQL & Web Development",
        description:
          "Comfortable querying relational databases with SQL and building responsive, interactive interfaces using modern web technologies.",
        icon: "layers",
      },
      {
        title: "Starting DSA & Competitive Coding",
        description:
          "Beginning structured Data Structures & Algorithms practice on LeetCode and Codeforces—focusing on consistency and honest learning rather than inflated claims.",
        icon: "compass",
      },
    ],
  },

  /**
   * Honest proficiency levels:
   * - "comfortable": Used regularly in coursework & projects
   * - "working": Currently working on & strengthening
   * - "starting": Just starting / Actively learning
   */
  skills: {
    subtitle:
      "An honest breakdown of my technical stack right now — separating what I already know and build with from what I am currently strengthening or just starting.",
    groups: [
      {
        category: "Programming Languages",
        items: [
          { name: "Python", level: "working", note: "Scripting, logic exercises & problem-solving" },
          { name: "C Programming", level: "working", note: "Pointers, arrays, functions & fundamentals" },
          { name: "SQL", level: "comfortable", note: "Queries, joins, filtering & relational tables" },
        ],
      },
      {
        category: "Web Development",
        items: [
          { name: "HTML5 & CSS3", level: "comfortable", note: "Semantic pages & responsive styling" },
          { name: "JavaScript", level: "working", note: "DOM interaction & API integration" },
          { name: "React & Tailwind", level: "starting", note: "Building modern component-driven UIs" },
        ],
      },
      {
        category: "DSA & Competitive Coding",
        items: [
          { name: "DSA Foundations", level: "starting", note: "Arrays, strings, recursion & complexity" },
          { name: "LeetCode", level: "starting", note: "Starting daily problem-solving practice" },
          { name: "Codeforces", level: "starting", note: "Beginning logic & Div. 4/3 contests" },
        ],
      },
      {
        category: "Tools & Workflow",
        items: [
          { name: "Git & GitHub", level: "comfortable", note: "Version control & repositories (@manxmohan)" },
          { name: "VS Code", level: "comfortable", note: "Primary code editor & debugging setup" },
          { name: "GCC & Python CLI", level: "working", note: "Compiling C & running terminal workflows" },
        ],
      },
    ],
  },

  projects: {
    subtitle:
      "Featured builds and ongoing programming practice—click View Case Study on any card to explore architecture, screenshots, and code examples. New projects can be added directly in src/config/profile.js.",
    items: [
      {
        id: "lifelink-sos",
        featured: true,
        title: "LifeLink SOS",
        tagline: "Emergency Assistance & Safety Web Platform",
        status: "Featured Prototype",
        description:
          "An emergency assistance and safety web platform built as a first-year college Design Thinking educational prototype to help users access emergency support, share their location, and keep vital medical info ready.",
        thumbnail: "/projects/lifelink-home.png",
        liveUrl: "https://project-life-link-3ri4dltx0-team-lifelink.vercel.app/",
        githubUrl: "https://github.com/manxmohan/lifelink-sos-compass",
        screenshots: [
          {
            label: "Landing Page",
            src: "/projects/lifelink-home.png",
            caption:
              "Life Link landing page featuring the one-tap SOS demo button, quick navigation, and emergency assistance overview.",
          },
          {
            label: "Emergency SOS",
            src: "/projects/lifelink-sos.png",
            caption:
              "Emergency SOS view (/sos) with the 3-second cancellation countdown and 4-step responder alert sequence.",
          },
          {
            label: "Nearby Help",
            src: "/projects/lifelink-nearby.png",
            caption:
              "Nearby emergency services directory (/nearby) filterable by Hospital, Ambulance, Police, Fire Station, and Pharmacy.",
          },
          {
            label: "First-Aid Guide",
            src: "/projects/lifelink-aid.png",
            caption:
              "Interactive First-Aid Guide (/aid) featuring a 110 BPM CPR & calm breathing pacer plus emergency steps.",
          },
        ],
        highlights: [
          "One-tap SOS demo flow with 3-second accidental-tap cancellation countdown",
          "Nearby emergency services directory (Hospital, Ambulance, Police, Fire, Pharmacy)",
          "Interactive First-Aid Guide (CPR 110 BPM & breathing pacer) and Medical QR card",
        ],
        stack: ["React", "TypeScript", "TanStack Router", "Tailwind CSS", "QRCode", "Vercel"],
        repoSlug: "lifelink-sos-compass",
        caseStudy: {
          overview:
            "Life Link (LifeLink SOS) is an educational emergency response assistance prototype developed during a first-year Design Thinking project. It focuses on cutting response delays by bringing an emergency SOS trigger, sample GPS coordinates, nearby facilities, first-aid steps, medical profile data, and a scannable Patient ID QR code into one accessible web interface.",
          problem:
            "During sudden medical or safety emergencies, precious minutes are lost trying to communicate exact location coordinates, find the nearest hospital or ambulance, or share critical medical details like blood group and allergies while under stress.",
          solution:
            "Built a multi-route emergency web platform where users can trigger a demo SOS alert (with a 3-second cancel countdown), copy/share sample GPS coordinates, filter nearby hospitals and emergency units, follow an interactive CPR pacer, and generate a Patient ID QR code for rescuers to scan.",
          features: [
            "Emergency SOS Demo (/sos): One-tap SOS button with 3-second cancellation countdown and step-by-step alert confirmation flow",
            "Live Location View (/location): Sample GPS status, coordinates display, OpenStreetMap embed, and one-click coordinate copy/share",
            "Nearby Help Directory (/nearby): Filterable list of Hospitals, Ambulances, Police, Fire Stations, and Pharmacies with distance & ETA",
            "First-Aid Guide (/aid): Interactive CPR (110 BPM) & Calm Breathing pacer plus condition-specific steps and what to avoid",
            "Medical Profile & Contacts (/medical, /contacts): On-device storage for blood group, allergies, medications, and trusted contacts",
            "Medical QR & Rescuer Scanner (/dashboard, /rescuer, /scan): Patient ID QR generation and camera/image QR scanning workflow",
          ],
          contribution:
            "Collaborated as part of Team LifeLink in our first-year Design Thinking project—shaping the emergency user flows, prototyping the multi-screen web interface with Lovable/React, and organizing medical profile and nearby-help routes.",
          challenges:
            "Designing a calm, legible UI for high-stress scenarios, keeping sensitive medical records strictly on-device without a complex backend, and integrating browser QR code generation and scanning cleanly across routes.",
          learned:
            "Learned how to translate a human-centered Design Thinking problem into a multi-route React + TypeScript application, structure responsive Tailwind layouts, and clearly separate educational prototypes from real emergency infrastructure.",
          disclaimer:
            "Educational first-year Design Thinking prototype only — does not contact real emergency services (call 112 in India or local emergency services in an actual emergency).",
        },
      },
      {
        id: "c-programming",
        featured: false,
        title: "C Programming",
        tagline: "Ongoing Learning & Practice Collection",
        status: "Ongoing Practice",
        description:
          "An active, growing collection of C programming exercises covering number-based logic, loop patterns, recursion, and foundational problem-solving—built honestly as a learning repository rather than a finished software product.",
        githubUrl: "https://github.com/manxmohan",
        highlights: [
          "Number-based problems (primes, palindrome, Armstrong, GCD & digit logic)",
          "Loop-based problem solving, pattern printing & iterative tracing",
          "Recursion exercises and structured C logic-building practice",
        ],
        stack: ["C", "GCC", "Loops & Recursion", "Logic Building"],
        repoSlug: "",
        caseStudy: {
          overview:
            "This is my ongoing C Programming practice collection as a 2nd-semester Computer Science student at Graphic Era (Deemed to be University). Rather than presenting coursework exercises as finished commercial software, this showcase highlights how I build core algorithmic thinking, memory awareness, and debugging discipline in C.",
          problem:
            "Jumping straight into high-level frameworks without understanding loops, stack frames, recursion base cases, and memory layout makes debugging and Data Structures much harder later on.",
          solution:
            "Practicing foundational C problems consistently—tracing loops step by step, breaking down number-based logic, writing clean recursive functions, and compiling with strict GCC warnings.",
          features: [
            "Programming Exercises: Input/output formatting, conditionals, functions, and array manipulation",
            "Number-Based Problems: Prime checks, digit reversal, palindrome verification, GCD/LCM, and Armstrong numbers",
            "Loop-Based Problem Solving: Nested loops, series summation, frequency counting, and pattern generation",
            "Recursion Exercises: Factorial, Fibonacci tracing, sum of digits, and recursive array traversal",
            "Logic-Building Examples: Step-by-step dry runs and modular C helper functions",
          ],
          contribution:
            "Individually writing, compiling, and testing each C exercise from scratch as part of my daily semester coursework and self-study.",
          challenges:
            "Avoiding off-by-one loop boundaries, identifying clean base cases for recursion so functions terminate properly, and catching subtle type/pointer mistakes early.",
          learned:
            "Strengthened comfort with procedural decomposition, stack-frame reasoning in recursion, and translating plain-English problem statements into deterministic C code.",
          disclaimer:
            "Presented as an ongoing learning and practice collection — not a finished commercial software product.",
          practiceTopics: [
            {
              category: "Number Problems",
              title: "Palindrome & Digit Reversal",
              summary:
                "Using modulo and integer division inside a while loop to reverse digits without converting to strings.",
              code: `#include <stdio.h>\n\nint isPalindrome(int n) {\n    if (n < 0) return 0;\n    int original = n, reversed = 0;\n    while (n > 0) {\n        reversed = reversed * 10 + (n % 10);\n        n /= 10;\n    }\n    return original == reversed;\n}`,
            },
            {
              category: "Loop Solving",
              title: "Prime Check with Loop Optimization",
              summary:
                "Checking divisibility only up to sqrt(n) via i * i <= n to avoid unnecessary iterations.",
              code: `#include <stdio.h>\n\nint isPrime(int n) {\n    if (n <= 1) return 0;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}`,
            },
            {
              category: "Recursion",
              title: "Euclidean GCD & Digit Sum",
              summary:
                "Applying clean base cases and recursive reduction to compute greatest common divisor.",
              code: `#include <stdio.h>\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint sumDigits(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + sumDigits(n / 10);\n}`,
            },
            {
              category: "Logic Building",
              title: "Two-Pointer Array Reversal",
              summary:
                "Swapping elements in-place from both ends toward the center with O(1) extra space.",
              code: `void reverseArray(int arr[], int n) {\n    int left = 0, right = n - 1;\n    while (left < right) {\n        int temp = arr[left];\n        arr[left] = arr[right];\n        arr[right] = temp;\n        left++;\n        right--;\n    }\n}`,
            },
          ],
        },
      },
      {
        id: "sql-web-builds",
        featured: false,
        title: "Web Development & SQL Builds",
        tagline: "Responsive Interfaces & Structured Data Modeling",
        status: "Building",
        description:
          "Practical web development projects pairing clean responsive frontend layouts with structured SQL database thinking—focusing on intuitive user experience, live REST API data, and clean code organization.",
        githubUrl: "https://github.com/manxmohan/drishu",
        highlights: [
          "Relational table schemas, SQL queries, joins, and data organization",
          "Live GitHub API integration & interactive burgundy UI in this portfolio",
        ],
        stack: ["HTML", "CSS", "JavaScript", "SQL", "React"],
        repoSlug: "drishu",
        caseStudy: {
          overview:
            "A collection of frontend and data-modeling builds where I apply HTML, CSS, JavaScript, React, and SQL concepts to real interfaces—including this custom portfolio with live GitHub telemetry and interactive terminal.",
          problem:
            "Learning syntax in isolation doesn't teach how responsive layouts, async API states, and structured data work together in real web apps.",
          solution:
            "Building end-to-end interfaces with clean component structure, loading/error handling, session caching, and relational data design.",
          features: [
            "Responsive layouts tested across mobile, tablet, and desktop viewports",
            "Live REST API integration with loading skeletons and error recovery",
            "Structured SQL querying practice (SELECT, JOIN, GROUP BY, filtering)",
          ],
          contribution:
            "Designed and iterated on frontend components, styling tokens, and repository structure.",
          challenges:
            "Managing responsive alignment across viewports and handling asynchronous API rate limits gracefully.",
          learned:
            "Improved component composition in React, Tailwind layout responsiveness, and clean state management.",
        },
      },
      {
        id: "dsa-cp-journey",
        featured: false,
        title: "DSA, LeetCode & Codeforces Track",
        tagline: "Starting Competitive Programming & Core Algorithms",
        status: "Just Starting",
        description:
          "A dedicated, structured starting track for mastering Data Structures & Algorithms from the ground up—solving beginner-to-intermediate problems consistently across LeetCode and Codeforces in Python and C.",
        githubUrl: "https://github.com/manxmohan",
        highlights: [
          "Building pattern recognition for arrays, two-pointers, hashing, and recursion",
          "Tracking problem approaches and complexity notes honestly as I grow",
        ],
        stack: ["LeetCode", "Codeforces", "DSA", "Python / C"],
        repoSlug: "",
        caseStudy: {
          overview:
            "As I progress through my 2nd semester, I am starting structured DSA and competitive programming practice on LeetCode and Codeforces using Python and C.",
          problem:
            "Solving problems without a structured roadmap leads to memorizing solutions instead of understanding underlying time and space trade-offs.",
          solution:
            "Starting deliberately from core patterns—arrays, strings, basic hashing, recursion, and complexity analysis—before moving to advanced structures.",
          features: [
            "Consistent beginner problem sets on LeetCode and Codeforces",
            "Dual-language practice in C (for low-level control) and Python (for rapid prototyping)",
            "Complexity analysis notes alongside each solved pattern",
          ],
          contribution:
            "Self-directed daily practice focused on building steady problem-solving habits.",
          challenges:
            "Moving from brute-force O(n²) loops to cleaner O(n) or O(n log n) approaches.",
          learned:
            "Recognizing how constraints guide algorithm choice and how edge-case testing prevents hidden failures.",
          disclaimer:
            "Ongoing starting track — documented honestly as a learning journey.",
        },
      },
    ],
  },

  education: {
    subtitle: "Currently in my 2nd Semester building core computer science and programming foundations.",
    entries: [
      {
        degree: "Bachelor of Technology (B.Tech) in Computer Science",
        institution: "Graphic Era (Deemed to be University)",
        period: "2nd Semester · Ongoing",
        location: "Bell Road, Clement Town, Dehradun, Uttarakhand",
        summary:
          "Pursuing undergraduate Computer Science studies at Graphic Era (Deemed to be University), actively applying classroom concepts in C, Python, SQL, and Web Development through daily coding practice and personal projects.",
        coursework: [
          "C Programming",
          "Python Programming",
          "SQL & Databases",
          "Web Development",
          "Starting DSA & Logic",
        ],
      },
    ],
  },

  journey: {
    subtitle:
      "My honest progression in computer science—from foundational syntax to web development and competitive problem-solving.",
    milestones: [
      {
        phase: "Semester 01 · Roots",
        title: "Programming Basics, SQL & First Web Pages",
        status: "Completed",
        description:
          "Built comfort with programming logic, HTML/CSS web fundamentals, and relational SQL queries for organizing and retrieving data.",
      },
      {
        phase: "Semester 02 · Current",
        title: "Strengthening Python, C & Modern Web Dev",
        status: "Active",
        description:
          "Working regularly with C and Python while building interactive web projects with JavaScript, React, and live REST APIs.",
      },
      {
        phase: "Starting Now · DSA",
        title: "Beginning LeetCode, Codeforces & Core DSA",
        status: "Starting",
        description:
          "Kicking off structured Data Structures & Algorithms practice alongside LeetCode and Codeforces to sharpen analytical speed and problem-solving.",
      },
      {
        phase: "Next Horizon",
        title: "Full-Stack Projects & Open Source",
        status: "Upcoming",
        description:
          "Combining backend databases, modern web frontends, and stronger algorithmic thinking to ship impactful software and contribute on GitHub.",
      },
    ],
  },
};
