// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import figmaLogo from './assets/tech_logo/figma.png';
import djangoLogo from './assets/tech_logo/djangologo.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import FastapiLogo from './assets/tech_logo/fastapilogo.png';
import vectordbLogo from './assets/tech_logo/vectordb.png';
import yoloLogo from './assets/tech_logo/yolologo.png';
import ragLogo from './assets/tech_logo/Raglogo.png';
import ocrLogo from './assets/tech_logo/ocrlogo.jpg';
import pytorchLogo from './assets/tech_logo/PyTorchLogo.webp';

// Education Section Logo's
import sunwayLogo from './assets/education_logo/sunway_logo.png';
import mmclogo from './assets/education_logo/MMC_logo.webp';
import jjlogo from './assets/education_logo/JJ_logo.png';

// Project Section Logo's
import legalEase from './assets/work_logo/LegalEase.png';
import petcareLogo from './assets/work_logo/pet_care.png';
import smartcarLogo from './assets/work_logo/Smartcar.png';
import Ailogo from './assets/work_logo/Ai_image.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Django', logo: djangoLogo },
      { name: 'Fastapi', logo: FastapiLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
    {
    title: 'AI and ML',
    skills: [
      { name: 'Vector Db', logo: vectordbLogo },
      { name: 'Rag', logo: ragLogo },
      { name: 'OCR', logo: ocrLogo },
      { name: 'Yolo', logo: yoloLogo },
      { name: 'PyTorch', logo: pytorchLogo },
    ],
  },
];
  
  export const education = [
    {
      id: 0,
      img: sunwayLogo,
      school: "Sunway College Kathmandu",
      date: "Nov 2024 - now",
      desc: "I am currently pursuing my  at Sunway College. My studies focus on advancing my knowledge in Computer science with Artificak Intelligence. I am actively engaging in coursework and projects to enhance my technical and professional skills.",
      degree: "Bsc hons. Computer Science with Artifical Intelligence",
    },
    {
      id: 1,
      img: mmclogo,
      school: "Madhyabindu multiple campus",
      date: "Sept 2020 - Aug 2022",
      desc: "I completed my class 12 education at Madhyabindu Multiple, which provided a strong foundation in theoretical and practical aspects of my chosen field.",
      degree: "NEB(XII) - Computer science",
    },
    {
      id: 2,
      img: jjlogo,
      school: "Jana jyoti secondary school",
      date: "Apr 2018 - March 2020",
      desc: "I completed my class 10 education at Jana Jyoti Secondary School, where I studied a curriculum including Science, Mathematics, and Computer Applications, laying the groundwork for my future academic pursuits.",
      degree: "Secondary school",
    },
  ];
  
  export const projects = [
    {
      id: 1,
      title: "LegalEase",
      description:
        "Legalease is an AI-powered legal chatbot designed to assist users with legal queries, especially in the business and tourism sectors.",
      image: legalEase,
      tags: ["Flask;", "Python", "Sql lite", "Vectordata base", "HTML", "CSS", "JavaScript", "Rag"],
      github: "https://github.com/shreyabhatta17/LEGALEASE-NEPAL.git",
    },
    {
      id: 3,
      title: "Smart Car parking system",
      description:
        "The Car Parking System uses ESP8266 with sensors to detect cars and send data to MQTT for real-time monitoring. It also lets users control a relay light remotely, making parking smart and efficient.",
      image: smartcarLogo,
      tags: ["Arduino IDE", "Tikercad"],
      github: "https://github.com/shreyabhatta17/Smart-Car-Parking-System.git",
    },
    {
      id: 4,
      title: "Petcare101",
      description:
        "Pet Care Guide that manage daily feeding with proper portion control, maintain hygiene with safe bathing routines, and ensure overall health and wellbeing.",
      image: petcareLogo,
      tags: ["HTML", "CSS"],
    },
    {
      id: 5,
      title: "Ai Image detector extension",
      description:
        "An extension that identifies whether an image is AI-generated or real, providing accurate verification for digital content.",
      image: Ailogo,
      tags: ["HTML", "CSS", "python", "Open CV"],
    },
  ];  