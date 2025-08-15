import type { Candidate } from '@/types'
export async function fetchCandidate(): Promise<Candidate> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: '111',
        name: 'srikanth peddireddy',
        title: 'FrontEnd Developer',
        location: 'Bangalore',
        email: 'srikanth9618.p@gmail.com',
        phone: '+91 8317670364',
        country: 'India',
        city: 'Bangalore',
        summary: 'Frontend Developer with 3+ years of experience designing and building responsive, high-performance web applications. Proficient in HTML5, CSS3/SCSS, JavaScript (ES6+), and modern frameworks like React.js.',
        currentOrganization: 'Mphasis',
        currentEmploymentStatus: 'Employed',
        dateOfBirth: '2001-10-02',
        relevantExperienceYears: 3,
        salaryExpectation: 10000,
        salaryType: 'Annual',
        languageSkills: 'English (Elementary proficiency)',
        skills: ['HTML', 'CSS', 'JavaScript', 'React.Js'],
        availableFrom: '2025-08-20',
        currentSalary: 7000,
        noticePeriod: '90 Days',
        address: 'Marathahalli Aswath Nagar.',
        totalExperienceYears: 3,
        avatarUrl: 'https://i.pravatar.cc/100?img=12'
      })
    }, 400)
  })
}

export async function updateCandidate(partial: Partial<Candidate>): Promise<Partial<Candidate>> {
  return new Promise((resolve) => setTimeout(() => resolve(partial), 300))
}