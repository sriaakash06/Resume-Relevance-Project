import { useState, useCallback, useEffect } from 'react';
import { Resume, JobDescription, RelevanceScore } from '../types';

export const useResumeSystem = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<JobDescription[]>([]);
  const [scores, setScores] = useState<RelevanceScore[]>([]);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  // Mock data for demonstration
  const generateMockData = useCallback(() => {
    const mockJobs: JobDescription[] = [
      {
        id: '1',
        title: 'Senior Data Scientist',
        company: 'Innomatics Research Labs',
        location: 'Hyderabad',
        uploadDate: new Date().toISOString(),
        requirements: {
          mustHave: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
          goodToHave: ['AWS', 'Docker', 'Kubernetes', 'TensorFlow'],
          experience: '3-5 years',
          qualifications: ['Master\'s in Data Science', 'Bachelor\'s in Computer Science'],
          certifications: ['AWS ML Specialty', 'Google Cloud ML']
        },
        description: 'Looking for an experienced data scientist to join our AI research team.',
        status: 'active'
      },
      {
        id: '2',
        title: 'Full Stack Developer',
        company: 'Innomatics Research Labs',
        location: 'Bangalore',
        uploadDate: new Date().toISOString(),
        requirements: {
          mustHave: ['React', 'Node.js', 'JavaScript', 'TypeScript'],
          goodToHave: ['Next.js', 'GraphQL', 'MongoDB', 'Redis'],
          experience: '2-4 years',
          qualifications: ['Bachelor\'s in Computer Science'],
          certifications: ['AWS Developer Associate']
        },
        description: 'Seeking a versatile full-stack developer for web application development.',
        status: 'active'
      },
    ];

    const mockResumes: Resume[] = [
      {
        id: '1',
        fileName: 'john_doe_resume.pdf',
        uploadDate: new Date().toISOString(),
        candidateName: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91-9876543210',
        experience: 4,
        skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'AWS'],
        education: ['Master\'s in Data Science'],
        certifications: ['AWS ML Specialty'],
        projects: ['Customer Churn Analysis', 'Recommendation System'],
        location: 'Hyderabad',
        fileType: 'pdf',
        fileSize: 245760,
        status: 'analyzed'
      },
      {
        id: '2',
        fileName: 'jane_smith_resume.pdf',
        uploadDate: new Date().toISOString(),
        candidateName: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+91-8765432109',
        experience: 3,
        skills: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Git'],
        education: ['Bachelor\'s in Computer Science'],
        certifications: [],
        projects: ['E-commerce Platform', 'Task Management App'],
        location: 'Bangalore',
        fileType: 'pdf',
        fileSize: 198432,
        status: 'analyzed'
      },
    ];

    const mockScores: RelevanceScore[] = [
      {
        id: '1',
        resumeId: '1',
        jobId: '1',
        overallScore: 87,
        breakdown: {
          skillMatch: 90,
          experienceMatch: 85,
          educationMatch: 95,
          certificationMatch: 80,
          projectMatch: 85
        },
        fitVerdict: 'High',
        missingSkills: ['Statistics', 'Docker'],
        missingCertifications: ['Google Cloud ML'],
        recommendations: [
          'Consider strengthening statistical knowledge',
          'Docker containerization experience would be valuable',
          'Excellent overall match for this position'
        ],
        analysisDate: new Date().toISOString(),
        processingTime: 2300
      },
      {
        id: '2',
        resumeId: '2',
        jobId: '2',
        overallScore: 78,
        breakdown: {
          skillMatch: 85,
          experienceMatch: 75,
          educationMatch: 90,
          certificationMatch: 60,
          projectMatch: 80
        },
        fitVerdict: 'Medium',
        missingSkills: ['TypeScript', 'GraphQL'],
        missingCertifications: ['AWS Developer Associate'],
        recommendations: [
          'Strong foundation in core technologies',
          'TypeScript knowledge would enhance profile',
          'Consider AWS certification for cloud skills'
        ],
        analysisDate: new Date().toISOString(),
        processingTime: 1800
      },
    ];

    setJobs(mockJobs);
    setResumes(mockResumes);
    setScores(mockScores);
  }, []);

  const handleResumeUpload = useCallback((files: FileList) => {
    setUploadStatus('uploading');
    
    // Simulate upload and processing
    setTimeout(() => {
      const newResumes: Resume[] = Array.from(files).map((file, index) => ({
        id: Date.now().toString() + index,
        fileName: file.name,
        uploadDate: new Date().toISOString(),
        candidateName: `Candidate ${Date.now() + index}`,
        email: `candidate${Date.now() + index}@email.com`,
        phone: '+91-9876543210',
        experience: Math.floor(Math.random() * 8) + 1,
        skills: ['Python', 'JavaScript', 'SQL', 'React'].filter(() => Math.random() > 0.3),
        education: ['Bachelor\'s Degree'],
        certifications: [],
        projects: ['Project A', 'Project B'].filter(() => Math.random() > 0.5),
        location: ['Hyderabad', 'Bangalore', 'Pune', 'Delhi NCR'][Math.floor(Math.random() * 4)] as Resume['location'],
        fileType: file.name.endsWith('.pdf') ? 'pdf' : 'docx',
        fileSize: file.size,
        status: 'processing'
      }));

      setResumes(prev => [...prev, ...newResumes]);
      setUploadStatus('success');

      // Simulate analysis completion
      setTimeout(() => {
        setResumes(prev => prev.map(resume => 
          newResumes.find(nr => nr.id === resume.id) 
            ? { ...resume, status: 'analyzed' as const }
            : resume
        ));
        
        // Generate mock scores for new resumes
        const newScores = newResumes.map(resume => ({
          id: resume.id + '_score',
          resumeId: resume.id,
          jobId: jobs[0]?.id || '1',
          overallScore: Math.floor(Math.random() * 40) + 50,
          breakdown: {
            skillMatch: Math.floor(Math.random() * 30) + 60,
            experienceMatch: Math.floor(Math.random() * 30) + 60,
            educationMatch: Math.floor(Math.random() * 20) + 70,
            certificationMatch: Math.floor(Math.random() * 40) + 40,
            projectMatch: Math.floor(Math.random() * 30) + 60
          },
          fitVerdict: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)] as RelevanceScore['fitVerdict'],
          missingSkills: ['Docker', 'Kubernetes', 'AWS'].filter(() => Math.random() > 0.5),
          missingCertifications: ['AWS Certification'].filter(() => Math.random() > 0.7),
          recommendations: [
            'Consider strengthening core skills',
            'Additional certifications would be beneficial'
          ],
          analysisDate: new Date().toISOString(),
          processingTime: Math.floor(Math.random() * 2000) + 1000
        }));

        setScores(prev => [...prev, ...newScores]);
      }, 3000);
    }, 1500);
  }, [jobs]);

  const handleJobUpload = useCallback((job: JobDescription) => {
    setJobs(prev => [...prev, job]);
  }, []);

  // Initialize with mock data
  useEffect(() => {
    generateMockData();
  }, [generateMockData]);

  return {
    resumes,
    jobs,
    scores,
    uploadStatus,
    handleResumeUpload,
    handleJobUpload,
  };
};