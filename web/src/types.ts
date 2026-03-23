export type BinLevel = 'Low' | 'Medium' | 'High';
export type BinStatus = 'Operational' | 'Normal' | 'Full' | 'Active';
export type AttendanceStatus = 'Present' | 'Absent';

export interface Bin {
  id: string;
  number: string;
  location: string;
  level: BinLevel;
  status: BinStatus;
  fillLevel: number;
  capacity: string;
  lastEmptied: string;
}

export interface JanitorLog {
  id: string;
  name: string;
  assignment: string;
  date: string;
  timeRange: string;
  workHours: string;
  attendance: AttendanceStatus;
}

export interface LabStats {
  totalBins: number;
  operationalBins: number;
  janitorsOnDuty: number;
  activeAlerts: number;
}
