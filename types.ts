
export enum ProgramType {
  ADA = 'Associate Degree in Arts (ADA)',
  ADS = 'Associate Degree in Science (ADS)',
  ADC = 'Associate Degree in Commerce (ADC)',
  ADIT = 'Associate Degree in IT (ADIT)',
  ADAI = 'Associate Degree in Artificial Intelligence (ADAI)'
}

export type ApplicationStatus = 'Pending' | 'Contacted' | 'Rejected';

export interface ApplicationData {
  id: string;
  fullName: string;
  fatherName: string;
  cnic: string;
  phone: string;
  email: string;
  lastQualification: string;
  marksObtained: string;
  totalMarks: string;
  selectedProgram: ProgramType;
  submissionDate: string;
  status: ApplicationStatus;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
