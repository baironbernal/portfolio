export const skills = [
    "Node.js",
    "Laravel",
    "React.js",
    "Angular",
    "Next.js",
    "Vue.js",
    "AWS",
    "AWS CDK",
    "Docker",
    "Zustand",
    "Redux",
    "NGRX",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "SASS",
    "MySQL",
    "Spring Boot",
    "Azure",
    "IBM WebSphere",
  ];

  export const projects = [
    {
      title: "Qargo Coffee E-commerce Platform",
      description:
        "High-performance SSR e-commerce application with microservices architecture, AWS infrastructure, and automated CI/CD pipelines.",
      tech: ["Next.js", "Laravel", "React.js", "AWS CDK", "Docker", "Zustand", "Tailwind CSS", "Inertia.js"],
      github: "https://github.com/baironbernal",
      demo: "https://qargocoffee.com/",
      image: "/qargo.webp",
      featured: true,
    },
    {
      title: "Halls Marketing Website",
      description:
        "A high-performance marketing platform for Halls, built with a distributed frontend architecture and server-side rendering (SSR) for optimal SEO and speed. Leveraging Azure cloud services, the application integrates React.js, Redux, and Next.js with Node.js microservices to deliver scalable, maintainable, and visually engaging experiences using SASS and Tailwind CSS",
      tech: ["React.js", "Redux", "Next.js", "Node JS microservices", "SASS", "Tailwind CSS"],
      github: "https://github.com/baironbernal/halls",
      demo: "https://halls-psi.vercel.app/",
      image: "/halls.webp",
      featured: true,
    },
    {
      title: "Davivienda COL - One Click",
      description:
        "Enterprise-grade portals with IBM WebSphere integration, featuring responsive dashboard modules and state management.",
      tech: ["Angular", "React.js", "NGRX", "Redux", "IBM WebSphere", "SCSS"],
      github: "https://github.com/baironbernal",
      demo: "https://www.davivienda.com/wps/portal/personas/nuevo",
      image: "/davivienda.webp",
      featured: false,
    },
    {
      title: "Davivienda Corredores - One Click",
      description:
        "Enterprise-grade portals with IBM WebSphere integration, featuring responsive dashboard modules and state management.",
      tech: ["Angular", "IBM WebSphere", "SCSS"],
      github: "https://github.com/baironbernal",
      demo: "https://www.daviviendacorredores.com/wps/portal/corredores/personas",
      image: "/corredores.webp",
      featured: false,
    },
    {
      title: "Cerobox Website",
      description:
        "Collaboration on CeroBox company on scalable web modules with Laravel backend, Vue.js frontend and differents customized e-commerces",
      tech: ["Laravel", "Vue.js", "Lumen", "REST API", "Tailwind CSS", "Blade"],
      github: "https://github.com/baironbernal",
      demo: "https://www.cerobox.com/",
      image: "/cerobox.webp",
      featured: false,
    },
  ]

  export const education = [
    {
      title: "Software Engineering",
      institution: "ECCI University, Bogotá D.C, Colombia",
      year: "2024",
      description: "Graduated with a degree in Software Engineering in 2024.",
      highlights: [
        "Advanced Algorithms, Database Systems, Web Development, Mobile App Development",
        "Senior Project: AI-powered code review tool (in progress)",
        "President of Computer Science Student Association"
      ]
    }
  ];

  export const experience = [
    {
      title: "Senior Full-Stack Developer",
      company: "Qargo Coffee Project",
      period: "Apr 2024 - Present",
      description:
        "Building high-performance SSR e-commerce applications using Next.js, Laravel, and React.js. Leading microservices architecture and AWS infrastructure management.",
      achievements: [
        "Architected full-stack applications with Zustand and Redux state management",
        "Deployed Dockerized microservices with AWS CDK infrastructure as code",
        "Implemented CI/CD pipelines with CloudFormation, Lambda, and API Gateway",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Ogilvy Project",
      period: "Jul 2023 - Apr 2024",
      description:
        "Developed marketing-focused web applications using React and Redux. Created dynamic landing pages for major marketing campaigns with SSR optimization.",
      achievements: [
        "Built responsive landing pages with HTML5, CSS3, and SASS",
        "Integrated microservices built in Spring Boot with Next.js SSR",
        "Implemented distributed architecture using Azure Blob Storage and Service Bus",
      ],
    },
    {
      title: "Software Engineer",
      company: "One-Click Project",
      period: "Feb 2020 - Mar 2023",
      description:
        "Developed enterprise-grade portals using Angular and React.js. Created Portlet scripts within IBM's WebSphere Portal with responsive design.",
      achievements: [
        "Built scalable dashboard modules for corporate users",
        "Modernized UIs transitioning from Angular/NGRX to React/Redux",
        "Collaborated with backend teams for seamless data service integration",
      ],
    },
    {
      title: "Laravel Developer",
      company: "Cerobox Project",
      period: "Jan 2019 - Feb 2020",
      description:
        "Developed scalable web modules using Vue.js, Blade templates, and Laravel. Responsible for backend API development with Lumen.",
      achievements: [
        "Built RESTful services supporting various business operations",
        "Created reusable responsive components with Tailwind CSS",
        "Implemented secure authentication and maintained code quality",
      ],
    },
    {
      title: "Fullstack Developer",
      company: "Inxait",
      period: "Jan 2018 - Feb 2019",
      description:
        "Started career building marketing and landing page projects with Laravel, MySQL, and responsive web interfaces using TDD practices.",
      achievements: [
        "Practiced Test-Driven Development for application reliability",
        "Optimized application performance and wrote clean, reusable code",
        "Supported senior developers in debugging and feature development",
      ],
    },
  ]