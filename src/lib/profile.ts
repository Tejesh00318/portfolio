export type Chapter = {
  id: string;
  label: string;
  kicker: string;
  line: string;
};

export const chapters: Chapter[] = [
  {
    id: "home",
    label: "Home",
    kicker: "01",
    line: "This is the front door. I build and deploy containerized applications on AWS and Kubernetes.",
  },
  {
    id: "about",
    label: "About",
    kicker: "02",
    line: "I'm an entry-level cloud and DevOps engineer, finishing my MCA and a six-month internship in Bangalore.",
  },
  {
    id: "skills",
    label: "Skills",
    kicker: "03",
    line: "Day to day that means AWS, Docker, Kubernetes, Jenkins, GitHub Actions, Terraform, and Ansible.",
  },
  {
    id: "experience",
    label: "Experience",
    kicker: "04",
    line: "At BDreamz I work the full path: cloud, CI, containers, infrastructure, and monitoring.",
  },
  {
    id: "projects",
    label: "Projects",
    kicker: "05",
    line: "Two things I shipped: a Java book store on Kubernetes, and Django with Postgres on EC2.",
  },
  {
    id: "study",
    label: "Study",
    kicker: "06",
    line: "MCA at 8.37, BCA at 8.1, plus a cloud certification and HackerRank SQL and Java.",
  },
  {
    id: "contact",
    label: "Contact",
    kicker: "07",
    line: "That's the tour. I'm in Bangalore — email, phone, LinkedIn, and GitHub are all here.",
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Cloud",
    items: ["AWS EC2", "S3", "IAM", "VPC", "RDS", "CloudWatch", "Lambda", "SNS"],
  },
  {
    title: "DevOps & CI/CD",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Jenkins",
      "GitHub Actions",
      "Maven",
      "SonarQube",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Infrastructure",
    items: ["Terraform", "Ansible", "Prometheus", "Grafana"],
  },
  {
    title: "Systems & scripting",
    items: ["Linux", "Ubuntu", "Windows", "Bash", "Python"],
  },
  {
    title: "Programming & web",
    items: ["Python", "Java", "C", "R", "Flask", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Data & fundamentals",
    items: ["PostgreSQL", "MySQL", "SQL", "Networking", "TCP/IP", "SDLC", "OOPs"],
  },
];

export const links = {
  email: "tejeshg92@gmail.com",
  phoneDisplay: "+91 87901 64356",
  phoneHref: "tel:+918790164356",
  linkedin: "https://linkedin.com/in/tejesh-gandla-1951b1236",
  github: "https://github.com/Tejesh00318",
  resume: "/resume.pdf",
  location: "Bangalore, Karnataka",
};
