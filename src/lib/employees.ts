export type Employee = {
  id: string;
  name: string;
  title: string;
  nextRole: string;
  department: string;
  location: string;
  manager: string;
  tenureYears: number;
  timeInRoleYears: number;
  performance: number; // 1-5
  potential: number; // 1-5
  goalAttainment: number; // 0-100
  skillsMatch: number; // 0-100
  learningHours: number;
  certifications: number;
  lastPromotionYears: number;
  flightRisk: "Low" | "Medium" | "High";
  workdayId: string;
  avatarSeed: string;
  strengths: string[];
  gaps: string[];
};

export type ScoreBreakdown = {
  performance: number;
  tenure: number;
  skills: number;
  learning: number;
  total: number;
  recommendation: "Strong candidate" | "Ready soon" | "Develop further";
};

export function scoreEmployee(e: Employee): ScoreBreakdown {
  const performance = Math.round(((e.performance / 5) * 0.6 + (e.goalAttainment / 100) * 0.4) * 100);
  const tenureScore = Math.min(100, Math.round((e.timeInRoleYears / 2.5) * 60 + (e.tenureYears / 6) * 40));
  const skills = e.skillsMatch;
  const learning = Math.min(100, Math.round((e.learningHours / 40) * 70 + (e.certifications / 4) * 30));
  const total = Math.round(performance * 0.4 + tenureScore * 0.2 + skills * 0.3 + learning * 0.1);
  const recommendation: ScoreBreakdown["recommendation"] =
    total >= 82 ? "Strong candidate" : total >= 70 ? "Ready soon" : "Develop further";
  return { performance, tenure: tenureScore, skills, learning, total, recommendation };
}

export const employees: Employee[] = [
  {
    id: "e-1042", workdayId: "WD-1042", name: "Amara Okafor", title: "Senior Product Designer",
    nextRole: "Staff Product Designer", department: "Design", location: "London",
    manager: "Priya Raman", tenureYears: 5.2, timeInRoleYears: 2.4, performance: 4.7,
    potential: 4.5, goalAttainment: 96, skillsMatch: 88, learningHours: 38,
    certifications: 3, lastPromotionYears: 2.4, flightRisk: "Low", avatarSeed: "amara",
    strengths: ["Design systems leadership", "Cross-functional influence", "Mentorship"],
    gaps: ["Quant research depth"],
  },
  {
    id: "e-2210", workdayId: "WD-2210", name: "Daniel Chen", title: "Software Engineer II",
    nextRole: "Senior Software Engineer", department: "Engineering", location: "Toronto",
    manager: "Eva Lindqvist", tenureYears: 3.1, timeInRoleYears: 2.0, performance: 4.5,
    potential: 4.6, goalAttainment: 92, skillsMatch: 90, learningHours: 44,
    certifications: 2, lastPromotionYears: 2.0, flightRisk: "Medium", avatarSeed: "daniel",
    strengths: ["System design", "Code review impact", "Reliability work"],
    gaps: ["Stakeholder communication"],
  },
  {
    id: "e-3318", workdayId: "WD-3318", name: "Sofia Marín", title: "Account Executive",
    nextRole: "Senior Account Executive", department: "Sales", location: "Madrid",
    manager: "Tom Becker", tenureYears: 2.8, timeInRoleYears: 2.1, performance: 4.4,
    potential: 4.2, goalAttainment: 118, skillsMatch: 82, learningHours: 22,
    certifications: 1, lastPromotionYears: 2.8, flightRisk: "Low", avatarSeed: "sofia",
    strengths: ["Quota over-attainment", "Enterprise pipeline", "Negotiation"],
    gaps: ["Forecasting accuracy"],
  },
  {
    id: "e-4401", workdayId: "WD-4401", name: "Jonas Weber", title: "Data Analyst",
    nextRole: "Senior Data Analyst", department: "Data", location: "Berlin",
    manager: "Nadia Cheng", tenureYears: 2.0, timeInRoleYears: 1.6, performance: 4.0,
    potential: 4.1, goalAttainment: 88, skillsMatch: 74, learningHours: 30,
    certifications: 2, lastPromotionYears: 2.0, flightRisk: "Medium", avatarSeed: "jonas",
    strengths: ["SQL depth", "Dashboard adoption"],
    gaps: ["Experimentation rigor", "Stakeholder storytelling"],
  },
  {
    id: "e-5519", workdayId: "WD-5519", name: "Priya Raman", title: "Design Manager",
    nextRole: "Director of Design", department: "Design", location: "Bengaluru",
    manager: "Rafael Souza", tenureYears: 7.4, timeInRoleYears: 3.0, performance: 4.8,
    potential: 4.7, goalAttainment: 101, skillsMatch: 92, learningHours: 51,
    certifications: 4, lastPromotionYears: 3.0, flightRisk: "Low", avatarSeed: "priya",
    strengths: ["Org building", "Hiring bar", "Executive presence"],
    gaps: ["Budget planning at director scale"],
  },
  {
    id: "e-6627", workdayId: "WD-6627", name: "Hannah Müller", title: "Customer Success Manager",
    nextRole: "Senior CSM", department: "Customer Success", location: "Munich",
    manager: "Kareem Idris", tenureYears: 1.8, timeInRoleYears: 1.6, performance: 3.9,
    potential: 4.0, goalAttainment: 84, skillsMatch: 70, learningHours: 18,
    certifications: 1, lastPromotionYears: 1.8, flightRisk: "Medium", avatarSeed: "hannah",
    strengths: ["Renewals", "Customer empathy"],
    gaps: ["Expansion motion", "Technical depth"],
  },
  {
    id: "e-7742", workdayId: "WD-7742", name: "Marcus Bell", title: "Engineering Manager",
    nextRole: "Senior Engineering Manager", department: "Engineering", location: "Austin",
    manager: "Eva Lindqvist", tenureYears: 6.0, timeInRoleYears: 2.8, performance: 4.6,
    potential: 4.4, goalAttainment: 94, skillsMatch: 86, learningHours: 33,
    certifications: 2, lastPromotionYears: 2.8, flightRisk: "Low", avatarSeed: "marcus",
    strengths: ["Delivery predictability", "Talent development"],
    gaps: ["Cross-org strategy"],
  },
  {
    id: "e-8855", workdayId: "WD-8855", name: "Yuki Tanaka", title: "Product Manager",
    nextRole: "Senior Product Manager", department: "Product", location: "Tokyo",
    manager: "Rafael Souza", tenureYears: 3.6, timeInRoleYears: 2.2, performance: 4.5,
    potential: 4.6, goalAttainment: 97, skillsMatch: 89, learningHours: 41,
    certifications: 3, lastPromotionYears: 2.2, flightRisk: "Low", avatarSeed: "yuki",
    strengths: ["Discovery rigor", "Roadmap clarity", "Data fluency"],
    gaps: ["Pricing & packaging"],
  },
  {
    id: "e-9963", workdayId: "WD-9963", name: "Olivia Grant", title: "Recruiter",
    nextRole: "Senior Recruiter", department: "People", location: "New York",
    manager: "Aiden Park", tenureYears: 2.4, timeInRoleYears: 2.0, performance: 4.2,
    potential: 4.0, goalAttainment: 110, skillsMatch: 78, learningHours: 24,
    certifications: 1, lastPromotionYears: 2.4, flightRisk: "Low", avatarSeed: "olivia",
    strengths: ["Pipeline conversion", "Hiring manager partnership"],
    gaps: ["Executive search"],
  },
  {
    id: "e-1108", workdayId: "WD-1108", name: "Rafael Souza", title: "Director of Product",
    nextRole: "VP of Product", department: "Product", location: "São Paulo",
    manager: "CEO", tenureYears: 8.1, timeInRoleYears: 3.4, performance: 4.7,
    potential: 4.8, goalAttainment: 99, skillsMatch: 90, learningHours: 36,
    certifications: 3, lastPromotionYears: 3.4, flightRisk: "Medium", avatarSeed: "rafael",
    strengths: ["Vision setting", "Board comms", "M&A integration"],
    gaps: ["Operational rigor at VP scale"],
  },
  {
    id: "e-1209", workdayId: "WD-1209", name: "Lena Petrova", title: "Marketing Specialist",
    nextRole: "Senior Marketing Manager", department: "Marketing", location: "Amsterdam",
    manager: "Aiden Park", tenureYears: 1.4, timeInRoleYears: 1.4, performance: 3.6,
    potential: 3.8, goalAttainment: 78, skillsMatch: 62, learningHours: 14,
    certifications: 0, lastPromotionYears: 1.4, flightRisk: "High", avatarSeed: "lena",
    strengths: ["Content velocity"],
    gaps: ["Strategic planning", "Channel ownership", "Tenure"],
  },
  {
    id: "e-1311", workdayId: "WD-1311", name: "Kareem Idris", title: "CS Team Lead",
    nextRole: "CS Manager", department: "Customer Success", location: "Dubai",
    manager: "Nadia Cheng", tenureYears: 4.5, timeInRoleYears: 2.6, performance: 4.4,
    potential: 4.3, goalAttainment: 93, skillsMatch: 84, learningHours: 28,
    certifications: 2, lastPromotionYears: 2.6, flightRisk: "Low", avatarSeed: "kareem",
    strengths: ["Coaching", "Playbook authorship"],
    gaps: ["Forecasting"],
  },
];

export const departments = Array.from(new Set(employees.map((e) => e.department))).sort();
