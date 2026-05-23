export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface Education {
  school: string
  degree: string
  major: string
  startDate: string
  endDate: string
  gpa: string
  courses: string[]
}

export interface Experience {
  company: string
  title: string
  startDate: string
  endDate: string
  description: string[]
}

export interface Internship {
  company: string
  title: string
  startDate: string
  endDate: string
  description: string[]
}

export interface Skill {
  name: string
  level: number
  category: string
}

export interface Achievement {
  date: string
  title: string
  level: string
}

export interface Honor {
  date: string
  title: string
}

export interface BlogPost {
  title: string
  date: string
  category: string
  tags: string[]
  summary: string
  content: string
}

export interface ResumeData {
  basic: {
    name: string
    title: string
    avatar: string
    email: string
    phone: string
    location: string
    party: string
    birth: string
    selfEvaluation: string[]
    social: SocialLink[]
  }
  education: Education[]
  internships: Internship[]
  workExperience: Experience[]
  skills: {
    certs: string[]
    tools: string[]
    programming: string[]
    office: string[]
  }
  patents: {
    title: string
    status: string
  }[]
  softwareCopyrights: {
    title: string
    status: string
  }[]
  competitions: Achievement[]
  honors: Honor[]
}
