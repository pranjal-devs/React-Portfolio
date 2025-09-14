// Skills Section Logo's - Using placeholder images since actual assets aren't available
const skillLogos = {
  html: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  css: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  sass: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg',
  javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  reactjs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  angular: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
  redux: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
  nextjs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  tailwindcss: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
  materialui: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg',
  bootstrap: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  springboot: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  nodejs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  express: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  mysql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  mongodb: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  c: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
  cpp: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  typescript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  github: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  vscode: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  postgresql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  csharp: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
  
  // For icons not available in Devicon or missing, you will need to find the official SVG/PNG from their brand’s assets
  postman: 'https://www.postman.com/assets/logos/postman-logo-stacked.svg',  // example: check Postman brand assets
  figma: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  netlify: 'https://www.netlify.com/v3/img/logos/netlify-color-primary.svg',
  vercel: 'https://vercel.com/button', // need the official logo from Vercel brand page
};

export const SkillsInfo = [
    {
        title : 'Frontend',
        skills : [
            { name : 'HTML', logo : skillLogos.html},
            { name : 'CSS', logo : skillLogos.css},
            { name : 'JavaScript', logo : skillLogos.javascript},
            { name : 'SASS', logo : skillLogos.sass},
            { name : 'ReactJS', logo : skillLogos.reactjs},
            { name : 'Redux', logo : skillLogos.redux},
            { name : 'NextJS', logo : skillLogos.nextjs},
            { name : 'Tailwind', logo : skillLogos.tailwindcss},
            { name : 'Material UI', logo : skillLogos.materialui},
            { name : 'Bootstrap', logo : skillLogos.bootstrap},
        ]
    },
    {
        title : 'Backend',
        skills : [
            { name: 'Springboot', logo: skillLogos.springboot },
            { name: 'Node JS', logo: skillLogos.nodejs },
            { name: 'Express JS', logo: skillLogos.express },
            { name: 'MySQL', logo: skillLogos.mysql },
            { name: 'MongoDB', logo: skillLogos.mongodb },
            { name: 'PostgreSQL', logo: skillLogos.postgresql },
        ]
    },
    {
            title: 'Languages',
            skills: [
            { name: 'C', logo: skillLogos.c },
            { name: 'C++', logo: skillLogos.cpp },
            { name: 'Java', logo: skillLogos.java },
            { name: 'Python', logo: skillLogos.python },
            { name: 'C-Sharp', logo: skillLogos.csharp },
            { name: 'JavaScript', logo: skillLogos.javascript },
            { name: 'TypeScript', logo: skillLogos.typescript },
            ],
    },
    {
        title : 'Tools',
        skills : [
            { name: 'Git', logo: skillLogos.git },
            { name: 'GitHub', logo: skillLogos.github },
            { name: 'VS Code', logo: skillLogos.vscode },
            { name: 'Postman', logo: skillLogos.postman },
            { name: 'Vercel', logo: skillLogos.vercel },
            { name: 'Netlify', logo: skillLogos.netlify },
            { name: 'Figma', logo: skillLogos.figma },
        ]
    }
];

export const education = [
    {
        id: 0,
        img: 'data:image/jpeg;base64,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',
        school: "Graphic Era (deemed to be University), Dehradun",
        date: "Aug 2023 - July 2027",
        grade: "8.60 CGPA",
        desc: "I am currently pursuing my B.Tech in Computer Science and Engineering from Graphic Era University, Dehradun. As a pre-final year student, I have developed a solid foundation in core subjects such as Data Structures, Algorithms, Object-Oriented Programming, DBMS, and Operating Systems. Alongside academics, I've built strong skills in full-stack web development, working with technologies like HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. I actively participate in technical events, coding contests, and workshops to keep enhancing my knowledge. My journey at Graphic Era has significantly contributed to both my technical growth and problem-solving abilities.",
        degree: "BTECH CSE Graphic Era University",
    },
    {
        id: 1,
        img: 'https://play-lh.googleusercontent.com/SN06-fz4smHxzyiMCgYKV-aDgVVKsxVq_lvzKKKh1tVU5AUbQXHXM2cHEicF3-ZOO30J=w600-h300-pc0xffffff-pd',
        school: "RAN Public School, Udham Singh Nagar",
        date: "Apr 2022 - March 2023",
        grade: "86.6%",
        desc: "I completed my Class 12th from RAN Public School, Rudrapur, with a focus on Physics, Chemistry, and Mathematics (PCM). My time at RAN helped me build a strong academic foundation and develop analytical thinking, which laid the groundwork for my journey into Computer Science and Engineering.",
        degree: "Senior Secondary Education (Class 12th-PCM)"
    },
    {
        id: 2,
        img: 'https://play-lh.googleusercontent.com/SN06-fz4smHxzyiMCgYKV-aDgVVKsxVq_lvzKKKh1tVU5AUbQXHXM2cHEicF3-ZOO30J=w600-h300-pc0xffffff-pd',
        school: "RAN Public School, Udham Singh Nagar",
        date: "Apr 2020 - March 2021",
        grade: "94.5%",
        desc: "I completed my Class 10th from RAN Public School, Rudrapur, with core subjects including Science, Social Science, Mathematics, English, and Hindi. Scoring 94.5%, this academic year played a key role in strengthening my basics and fostering a disciplined, curious approach to learning.",
        degree: "Secondary Education (Class 10th-CBSE)"
    }
];

export const Achievements = [
    {
        id : 0,
        company : "AIforTechies",
        desc : "Attended SQL using AI Workshop",
        img: 'https://images.pexels.com/photos/270373/pexels-photo-270373.jpeg?auto=compress&cs=tinysrgb&w=300&h=200'
    },
    {
        id : 1,
        img : 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
        company : "Amazon Web Services",
        role : "",
        date : "",
        desc : "Completed the Cloud Practitioner course from AWS SKILL BUILDER and played the cloud practitionar game",
    },
    {
        id : 2,
        img : 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
        company : "Amazon Web Services",
        role : "",
        date : "",
        desc : "Completed the Cloud Essentials course from AWS Skill Builder"
    },
    {
        id : 3,
        img : 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
        company : "Graphic Era (deemed to be University)",
        role : "",
        date : "",
        desc : "Participated in the Graphethon organised by Graphic Era University"
    },
    {
        id: 4,
        img : 'https://images.pexels.com/photos/270373/pexels-photo-270373.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
        company : "Leetcode",
        role : "",
        date : "",
        desc : "Completed 250+ Problems on LEETCODE and got certified with 100 days badge by LEETCODE (online coding platform)"
    }
];

export const projects = [
    {
        id : 4,
        title : "Content Management System",
        description : "Developed a full-stack content sharing platform using MERN stack. Implemented secure login/signup flows with JWT, bcrypt, and Zod validation.Enabled users to create/share curated content in rooms with MongoDB storage. Planned integration with OpenAI API for AI-powered search & recommendations..",
        tags : ["ReactJS", "TailwindCSS", "MongoDB", "ExpressJS", "NodeJS"],
        github : "https://github.com/pranjal-devs/RecallRoom.git",
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/3dc1dd215673841.Y3JvcCw4MDgsNjMyLDAsMA.png'
    },
    {
        id : 0,
        title : "Visual Collaborative System ",
        description : "Built a multi-user collaborative drawing & messaging platform with Node.js, Express, WebSockets, and PostgreSQL. Designed modular monorepo architecture with Turborepo for reusable backend packages.Implemented REST APIs, JWT-based authentication, and real-time synchronization.Developed responsive UI using Next.js, TailwindCSS, and Canvas API.",
        tags : ["NextJS","TurboRepos","CanvasAPI","Websockets"],
        github : "https://github.com/pranjal-devs/Collab-Canvas.git",
        image: 'https://excalidraw.nyc3.cdn.digitaloceanspaces.com/lp-cms/media/Diagram_in_Excalidraw.png'
    },
    {
        id : 2,
        title : "ConverSync (Chat App)",
        description : "Developed a full-stack real-time chat platform using OpenAI API's,  React, TypeScript, Node.js, Socket.IO, and MongoDB. Implemented secure authentication with JWT and bcrypt; enabled users to join unique chat rooms and exchange instant messages. Integrated AI-powered chatbot (via OpenAI API) to assist users with smart replies, sentiment analysis, and contextual responses.",
        tags : ["GeminiAPI", "ExpressJS", "MongoDB", "ReactJS", "TailwindCSS", "Socket.io"],
        github : "https://github.com/pranjal-devs/Real-Time-Chat-ConverSync.git",
        image: 'https://cdn.prod.website-files.com/5d249063a5dbec3c6f57a8d4/655650939aed4005d06d91e2_bq5YimmtuKD4dc4Q3U4xVLBrwpIHhU34X-ZyF23lzBKZMnI4l0SNAQNFEn-0lLwkGa6sZY4zrW7AOASANn7RPvE4nc5mW4MMzRFR81uFn3os0bvICTlSTeKQIMYskRhQckUGEfWjOdjp9q2v2_nabXs.png'
    },
    {
        id : 1,
        title : "AI-Powered SQL Healthcare Management System",
        description : "Designed and implemented a 12+ entity relational schema (Users, Patients, Doctors, Billing, Prescriptions,etc.) using PostgreSQL and Prisma ORM. Built a role-based system (Patient/Doctor/Admin) with full REST APIs, enforcing referential integrity, constraints, and cascading deletes. Developed optimized queries, views, and indexes to handle thousands of patient and appointment records with minimal latency.",
        tags : ["NextJS", "PostgresSQL", "Tailwind", "PrismaORM", "Typescript"],
        github : "https://github.com/pranjal-devs/advanced-healthcare-management.git",
        image: 'https://graffersid.com/wp-content/uploads/2023/08/GraffersID-Case-Study-Hospital-Management-System.webp'
    },
    {
        id : 3,
        title : "Portfolio Website",
        description : "Personal Portfolio website built using Vite + ReactJS and TailwindCSS to showcase my Achievements, Projects, Education etc",
        tags : ["Reactjs","Vite","TailwindCSS"],
        github : "https://github.com/pranjal-devs/Portfolio.git",
        image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600&h=400'
    }
];