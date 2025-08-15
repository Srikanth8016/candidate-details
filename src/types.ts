export type EmploymentStatus = 'Employed' | 'Open to opportunities' | 'Freelance' | 'Unemployed';

export interface Candidate {
  id: string;
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  summary: string;
  currentOrganization: string;
  currentEmploymentStatus: EmploymentStatus;
  dateOfBirth: string;
  relevantExperienceYears: number;
  salaryExpectation: number;
  salaryType: 'Annual' | 'Monthly';
  languageSkills: string;
  skills: string[];
  availableFrom: string;
  currentSalary: number;
  noticePeriod: string;
  address: string;
  totalExperienceYears: number;
  avatarUrl?: string;
}

export interface JobAssignment {
  id: string;
  title: string;
  company: string;
  assignedTo: string;
  date: string;
  status: 'Assigned' | 'In Review' | 'Interviewing';
}

export interface Note {
  id: string;
  type: 'Note' | 'To Do';
  author: string;
  text: string;
  createdAt: string; // ISO
}