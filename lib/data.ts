export type Certificate = {
  id: number;
  title: string;
  issuer: string;
  description: string;
  image: string;
  badge: string;
};

export type Project = {
  id: number;
  title: string;
  category?: string;
  poster: string;
  additionalPhotos: string[];
  description: string;
  pdf: string;
};

export type Achievement = {
  title: string;
  desc: string;
  photos: string[];
  video?: string;
};

export type IsefEntry = {
  year: string;
  title: string;
  desc: string;
  photos: string[];
};

export type VolunteerItem = {
  title: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  hours: string;
  description: string;
  photos: string[];
};

export type ResearchPaper = {
  title: string;
  authors: string;
  year: string;
  journal: string;
  volume: string;
  publisher: string;
  doi: string;
  date: string;
  image: string;
  description: string;
};

export type Sport = {
  title: string;
  desc: string;
  image: string;
};

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Egypt Science and Engineering Fair (ESEF 2026)",
    issuer: "Intel ISEF | Issued 2026",
    description:
      "Participated in the Egypt Science and Engineering Fair (ESEF 2026) with the AquaPure water-filtration project.",
    image: "images/certificates/certificate1/1.jfif",
    badge: "Water Treatment",
  },
  {
    id: 2,
    title: "Award Recipient — 7th International Innovation Exhibition",
    issuer: "Academy of Scientific Research and Technology | Issued 2023",
    description:
      "Received recognition for the project Treatment of Carbon Emissions from Coal at the exhibition in Egypt's New Administrative Capital.",
    image: "images/certificates/certificate2/1.jfif",
    badge: "Climate Action",
  },
  {
    id: 3,
    title: "2nd Place | Sustainability and Climate Change – Tech Innovation Challenge 2026",
    issuer:
      "Arab Academy for Science, Technology and Maritime Transport (AASTMT) | Issued 2026",
    description:
      "Won 2nd Place in the Sustainability and Climate Change category at the 5th Tech-Innovation Challenge 2026. Project: AquaPure – A multi-stage filtration system for rural water security.",
    image: "images/certificates/certificate3/1.jfif",
    badge: "Water Treatment",
  },
  {
    id: 4,
    title: "IEEE CASS Competition (High School Track)",
    issuer: "IEEE Circuits and Systems Society (CASS) | Issued 2026",
    description:
      "Participated in the IEEE CASS Competition (High School Track) with the AquaPure project.",
    image: "images/certificates/certificate4/1.jfif",
    badge: "Water Treatment",
  },
  {
    id: 5,
    title: "Zpreneurs Competition — Participant",
    issuer: "Build Your Future (BYF) | Issued 2025",
    description:
      "Participated in the Zpreneurs Competition with the AquaPure project.",
    image: "images/certificates/certificate5/1.jfif",
    badge: "Water Treatment",
  },
  {
    id: 6,
    title: "Blue Ocean Student Entrepreneurs Mini-Course",
    issuer: "Blue Ocean Student Entrepreneur Competition | Issued 2026",
    description:
      "Certificate of Completion for Blue Ocean Strategy and developing innovative business ideas.",
    image: "images/certificates/certificate6/1.jfif",
    badge: "Business Innovation",
  },
  {
    id: 7,
    title: "State Award for the Young Creator",
    issuer: "Ministry of Culture, Supreme Council of Culture | Issued 2021",
    description:
      "Distinguished participation and advancement to the final stage of the State Award for the Young Creator (Scientific Innovations branch).",
    image: "images/certificates/certificate7/1.jfif",
    badge: "Innovation",
  },
  {
    id: 8,
    title: "Certificate of Appreciation",
    issuer: "EGY STEM | Issued June 2026",
    description:
      "Completed Level 1 of EGY STEM's robotics and Arduino programming course.",
    image: "images/certificates/certificate8/1.jpg",
    badge: "Robotics",
  },
  {
    id: 9,
    title: "2026 Aspire Leaders Program – Certificate of Completion",
    issuer: "Aspire Institute | Issued July 2026",
    description:
      "Successfully completed all modules of the 2026 Aspire Leaders Program at Aspire Institute, completing 40 hours of coursework focused on leadership development, self-confidence, critical thinking, communication skills, and creating positive social impact within a global community.",
    image: "images/certificates/certificate9/1.jpg",
    badge: "Leadership & Personal Development",
  },
  {
    id: 10,
    title: "Lumiere Research Scholar Program – 2025 Summer Cohort",
    issuer: "Lumiere Education | Issued August 29, 2025",
    description:
      "Successfully completed the Lumiere Research Scholar Program as part of the 2025 Summer Cohort, an academic research enrichment program organized by Lumiere Education.",
    image: "images/certificates/certificate10/1.jpg",
    badge: "Research & Academic Enrichment",
  },
  {
    id: 11,
    title: "9th Cairo Water Week 2026 – Certificate of Participation",
    issuer:
      "Ministry of Water Resources and Irrigation, Egypt | Issued October 2026",
    description:
      'Participated in the 9th Cairo Water Week, held from 25–29 October 2026, under the patronage of President Abdel Fattah El-Sisi. Contributed to sessions and discussions addressing water sustainability, peace, and shared prosperity under the theme "Water as a Catalyst for Peace, Shared Prosperity, and a Sustainable Planet."',
    image: "images/certificates/certificate11/1.jpg",
    badge: "Water Treatment",
  },
  {
    id: 12,
    title: "Marketing Team Member — Certificate of Achievement",
    issuer: "ISPC Physics | Certificate of Achievement",
    description:
      "Recognized as a Marketing Team Member for contributing to ISPC Physics marketing and branding.",
    image: "images/certificates/certificate12/1.jpg",
    badge: "Marketing & Branding",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "AquaPure: Multi-Stage Filtration for Rural Water Security",
    category: "Water Treatment",
    poster: "images/projects/project1/1.jpg",
    additionalPhotos: [
      "images/projects/project1/2.jpg",
      "images/projects/project1/3.jpg",
    ],
    description:
      "A multi-stage filtration system designed to improve water quality using natural coagulants and activated carbon. In documented canal-water testing, the prototype achieved 99% bacterial removal. This result describes bacterial removal and should not be read as a guarantee of drinking-water safety.",
    pdf: "images/projects/project1/poster.pdf",
  },
  {
    id: 2,
    title: "From Coal to Chemistry",
    poster: "images/projects/project2/1.jpg",
    additionalPhotos: ["images/projects/project2/2.jpg"],
    description:
      "An investigation of the role of destructive distillation in producing toluene from coal-derived material.",
    pdf: "images/projects/project2/poster.pdf",
  },
  {
    id: 3,
    title: "Intelligent Automated Greenhouse Control System",
    poster: "images/projects/project3/1.jpg",
    additionalPhotos: [
      "images/projects/project3/2.jpg",
      "images/projects/project3/photo_3_2026-04-24_20-55-04.jpg",
    ],
    description:
      "An Arduino-based greenhouse controller that combines environmental sensors and actuators to monitor temperature, light, and soil moisture, then adjusts growing conditions automatically.",
    pdf: "images/projects/project3/poster.pdf",
  },
  {
    id: 4,
    title: "Recycled E-Waste Miniature Climate Chamber",
    poster: "images/projects/project4/1.jpg",
    additionalPhotos: ["images/projects/project4/2.jpg"],
    description:
      "This project presents a low-cost, recycled climate chamber designed to control and monitor temperature and humidity for laboratory experiments.",
    pdf: "images/projects/project4/poster.pdf",
  },
  {
    id: 5,
    title: "Eco Micro-Hydropower Station",
    poster: "images/projects/project5/1.jpg",
    additionalPhotos: ["images/projects/project5/2.jpg"],
    description:
      "A micro-hydropower prototype designed to use a turbine and generator to produce electricity from small water flows.",
    pdf: "images/projects/project5/poster.pdf",
  },
  {
    id: 6,
    title: "Vertical-Lift Warren Truss Bridge for Urban Congestion",
    poster: "images/projects/project6/1.jpg",
    additionalPhotos: ["images/projects/project6/2.jpg"],
    description:
      "A vertical-lift Warren truss bridge concept explored as a cost-conscious infrastructure response to urban congestion in Egypt.",
    pdf: "images/projects/project6/poster.pdf",
  },
  {
    id: 7,
    title:
      "SafeVision – AI-Powered Smart Helmet for Motor-Function Monitoring & Fall Detection",
    poster: "images/projects/project7/1.jpg",
    additionalPhotos: [
      "images/projects/project7/2.jpg",
      "images/projects/project7/3.jpg",
    ],
    description:
      "Developed an Edge AI wearable prototype that uses sensors and machine learning to monitor motor function, detect falls, and send real-time alerts. In testing, it achieved 92.29% classification accuracy and 95.25% fall-detection recall.",
    pdf: "images/projects/project7/poster.pdf",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Third Place - 6th Scientific Exhibition",
    desc: "Received third place at the 6th Scientific Exhibition for Water Is the Basis of Life, a water-purification project using moringa seeds.",
    photos: [
      "images/achievements/achievements1/1.jpg",
      "images/achievements/achievements1/2.jpg",
      "images/achievements/achievements1/3.jpg",
    ],
  },
  {
    title: "State Award for the Young Creator",
    desc: "Advanced to the final stage of the 2021 State Award for the Young Creator in the Scientific Innovations branch.",
    photos: [
      "images/achievements/achievements2/1.jpg",
      "images/achievements/achievements2/2.jpg",
    ],
  },
  {
    title: "7th International Innovation Exhibition",
    desc: "Received recognition for Treatment of Carbon Emissions from Coal at the exhibition in Egypt's New Administrative Capital.",
    photos: [
      "images/achievements/achievements3/1.jpg",
      "images/achievements/achievements3/2.jpg",
      "images/achievements/achievements3/3.jpg",
      "images/achievements/achievements3/4.jpg",
      "images/achievements/achievements3/5.jpg",
    ],
  },
  {
    title: "2nd Place | Sustainability and Climate Change – Tech Innovation Challenge 2026",
    desc: "Placed second in the Sustainability and Climate Change category with AquaPure at the 2026 Tech Innovation Challenge.",
    photos: [
      "images/achievements/achievements4/1.jpg",
      "images/achievements/achievements4/2.jpg",
      "images/achievements/achievements4/3.jpg",
      "images/achievements/achievements4/4.jpg",
    ],
  },
  {
    title: "2nd Place – Young Water Inventors",
    desc: "Placed second globally in Young Water Inventors at the 9th Cairo Water Week for a water-sustainability solution.",
    photos: [
      "images/achievements/achievements5/1.jpg",
      "images/achievements/achievements5/2.jpg",
      "images/achievements/achievements5/3.jpg",
      "images/achievements/achievements5/4.jpg",
    ],
  },
  {
    title: "3rd place Worldwide - Xylem Global Student Innovation Challenge",
    desc: "High School Track, the Water Quality Challenge, the US$1,500 prize and the four-member team. It also gives the Xylem statistics: 3,006 registrations, 120+ countries and territories, 276 qualified projects, 28 mentors and 27 judges.",
    photos: ["images/achievements/xylem/cover.jpg"],
    video:
      "https://media.githubusercontent.com/media/yousefiraqii/Portfolio/main/public/videos/xylem/details.mp4",
  },
];

export const isefJourney: IsefEntry[] = [
  {
    year: "2020",
    title: "Natural Coagulation with Moringa Seeds",
    desc: "In Grade 5, I qualified for the local exhibition in Dakahlia with a project on natural coagulation using moringa seeds.",
    photos: [
      "images/isef/year1/1.jpg",
      "images/isef/year1/2.jpg",
      "images/isef/year1/3.jpg",
      "images/isef/year1/4.jpg",
    ],
  },
  {
    year: "2022",
    title: "Natural Coagulation with Moringa Seeds",
    desc: "In Grade 7, I improved the project and qualified for the online Republican Exhibition.",
    photos: ["images/isef/year2/1.jpg"],
  },
  {
    year: "2023",
    title: "From Coal to Chemistry: Carbon Emission Treatment",
    desc: "In Grade 8, I presented an updated project on treating carbon emissions from coal and qualified for the local exhibition in Dakahlia.",
    photos: [
      "images/isef/year3/1.jpg",
      "images/isef/year3/2.jpg",
      "images/isef/year3/3.jpg",
      "images/isef/year3/4.jpg",
    ],
  },
  {
    year: "2024",
    title: "From Coal to Chemistry: Carbon Emission Treatment",
    desc: "In Grade 9, I continued improving the project and again qualified for the local exhibition in Dakahlia.",
    photos: ["images/isef/year4/1.jpg", "images/isef/year4/2.jpg"],
  },
  {
    year: "2025",
    title: "From Coal to Chemistry: Carbon Emission Treatment",
    desc: "In grade 10, my colleague Abdullah Khafaja and I developed the project, but we only made it to the local exhibition in Ismailia.",
    photos: ["images/isef/year5/1.jpg", "images/isef/year5/2.jpg"],
  },
  {
    year: "2026",
    title: "AquaPure: Multi-Stage Filtration for Rural Water Security",
    desc: "In grade 11, my colleague Mokhtar and I worked on a project to purify canal water, and we qualified for the national stage.",
    photos: [
      "images/isef/year6/1.jpg",
      "images/isef/year6/2.jpg",
      "images/isef/year6/3.jpg",
      "images/isef/year6/4.jpg",
    ],
  },
];

export const volunteerItems: VolunteerItem[] = [
  {
    title: "Volunteering at Hospital 57357",
    organization: "Children's Cancer Hospital Foundation 57357",
    location: "Hospital 57357, Egypt",
    start: "May 13, 2025",
    end: "July 27, 2025",
    hours: "37 hours and 11 minutes",
    description:
      "I volunteered at Hospital 57357 in support of children with cancer, contributing 37 hours and 11 minutes of service.",
    photos: [
      "images/volunteer/57357/volunteer.jpg",
      "images/volunteer/57357/foundation.jpg",
    ],
  },
];

export const researchPapers: ResearchPaper[] = [
  {
    title:
      "AquaPure: A Low-Cost, Multi-Stage Natural Filtration System Using Local and Recycled Materials for Sustainable Rural Water Security in Egypt",
    authors: "A. Hegazy, M. Mahmoud, M. Shaaban, & Y. Al Iraqi",
    year: "2026",
    journal:
      "International Journal of Scientific and Research Publications (IJSRP)",
    volume: "Vol. 16, No. 06, pp. 13–15 (Version 2.0)",
    publisher: "Zenodo",
    doi: "https://doi.org/10.5281/zenodo.20690644",
    date: "June 14, 2026",
    image: "images/research/aquapure-paper.jpg",
    description:
      "This paper documents AquaPure, a multi-stage filtration system built with locally sourced and recycled materials to address rural water-quality challenges. It reports 97%+ purification efficiency. Separate canal-water testing recorded 99% bacterial removal; these figures describe different measures and do not alone establish drinking-water safety.",
  },
];

export const sports: Sport[] = [
  {
    title: "Karate",
    desc: "Trained in karate from age 7 through the Brown 1 belt level.",
    image: "images/sports/karate-child.jpg",
  },
  {
    title: "Current Training",
    desc: "I train to stay fit.",
    image: "images/sports/gym-recent.jpg",
  },
];

export const stats = [
  { value: 7, label: "YEARS" },
  { value: projects.length, label: "PROJECTS" },
  { value: certificates.length, label: "CERTIFICATES" },
  { value: 37, label: "HOURS" },
];

export const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/yousef_al3raky?igsh=MXgwZW53cHFnZmxjag==",
  },
];
