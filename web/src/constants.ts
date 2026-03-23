import { Bin, JanitorLog, LabStats } from './types';

export const MOCK_BINS: Bin[] = [
  { id: '1', number: '1', location: 'CL 1 (3rd Floor)', level: 'Low', status: 'Operational', fillLevel: 15, capacity: '60L', lastEmptied: '2h ago' },
  { id: '2', number: '2', location: 'CL 2 (3rd Floor)', level: 'Medium', status: 'Operational', fillLevel: 45, capacity: '60L', lastEmptied: '4h ago' },
  { id: '3', number: '3', location: 'CL 3 (4th Floor)', level: 'High', status: 'Full', fillLevel: 98, capacity: '120L', lastEmptied: '1d ago' },
  { id: '4', number: '4', location: 'CL 4 (4th Floor)', level: 'Low', status: 'Operational', fillLevel: 5, capacity: '60L', lastEmptied: '1h ago' },
  { id: '5', number: '5', location: 'CL 5 (5th Floor)', level: 'Medium', status: 'Operational', fillLevel: 62, capacity: '60L', lastEmptied: '3h ago' },
  { id: '6', number: '6', location: 'CL 6 (5th Floor)', level: 'High', status: 'Full', fillLevel: 92, capacity: '120L', lastEmptied: '12h ago' },
  { id: '7', number: '7', location: 'CL 7 (4th Floor)', level: 'Low', status: 'Operational', fillLevel: 20, capacity: '60L', lastEmptied: 'Just now' },
];

export const MOCK_JANITOR_LOGS: JanitorLog[] = [
  { id: '1', name: 'Arji Pastera', assignment: 'Bin 1 - CL 1', date: 'March 20, 2026', timeRange: '8:00 AM - 12:00 PM', workHours: '4h', attendance: 'Present' },
  { id: '2', name: 'Rovic Pastera', assignment: 'Bin 2 - CL 2', date: 'March 20, 2026', timeRange: '9:00 AM - 1:00 PM', workHours: '4h', attendance: 'Present' },
  { id: '3', name: 'JP Pastera', assignment: 'Bin 3 - CL 3', date: 'March 20, 2026', timeRange: '10:00 AM - 2:00 PM', workHours: '4h', attendance: 'Absent' },
  { id: '4', name: 'Mark Dela Cruz', assignment: 'Bin 4 - CL 4', date: 'March 20, 2026', timeRange: '8:00 AM - 12:00 PM', workHours: '4h', attendance: 'Present' },
  { id: '5', name: 'John Reyes', assignment: 'Bin 5 - CL 5', date: 'March 20, 2026', timeRange: '9:00 AM - 1:00 PM', workHours: '4h', attendance: 'Present' },
  { id: '6', name: 'Paul Santos', assignment: 'Bin 6 - CL 6', date: 'March 20, 2026', timeRange: '10:00 AM - 2:00 PM', workHours: '4h', attendance: 'Present' },
  { id: '7', name: 'Ronnel Orida', assignment: 'Bin 7 - CL 7', date: 'March 20, 2026', timeRange: '8:00 AM - 12:00 PM', workHours: '4h', attendance: 'Present' },
];

export const MOCK_STATS: LabStats = {
  totalBins: 7,
  janitorsOnDuty: 7,
  operationalBins: 5,
};
