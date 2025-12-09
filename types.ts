export interface QAPair {
  question: string;
  answer: string;
}

export interface ReportData {
  schoolName: string;
  principalName: string;
  teacherName: string;
  studentName: string;
  topic: string;
}

export enum GeneratorStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}