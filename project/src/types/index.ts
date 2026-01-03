export interface Resume {
  id: string;
  fileName: string;
  uploadDate: string;
  candidateName: string;
  email: string;
  phone: string;
  experience: number;
  skills: string[];
  education: string[];
  certifications: string[];
  projects: string[];
  location: string;
  fileType: 'pdf' | 'docx';
  fileSize: number;
  status: 'uploaded' | 'processing' | 'analyzed' | 'error';
}

export interface JobDescription {
  id: string;
  title: string;
  company: string;
  location: 'Hyderabad' | 'Bangalore' | 'Pune' | 'Delhi NCR';
  uploadDate: string;
  requirements: {
    mustHave: string[];
    goodToHave: string[];
    experience: string;
    qualifications: string[];
    certifications: string[];
  };
  description: string;
  status: 'active' | 'closed' | 'draft';
}

export interface RelevanceScore {
  id: string;
  resumeId: string;
  jobId: string;
  overallScore: number;
  breakdown: {
    skillMatch: number;
    experienceMatch: number;
    educationMatch: number;
    certificationMatch: number;
    projectMatch: number;
  };
  fitVerdict: 'High' | 'Medium' | 'Low';
  missingSkills: string[];
  missingCertifications: string[];
  recommendations: string[];
  analysisDate: string;
  processingTime: number;
}

export interface AnalyticsSummary {
  totalResumes: number;
  totalJobs: number;
  averageScore: number;
  highFitCount: number;
  mediumFitCount: number;
  lowFitCount: number;
  topSkills: { skill: string; count: number }[];
  locationBreakdown: { location: string; count: number }[];
}