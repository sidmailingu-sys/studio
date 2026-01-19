import type { Task, Log } from '@/lib/types';
import { addDays, subDays, subHours } from 'date-fns';

const now = new Date();

export const initialTasks: Task[] = [
  {
    id: 'TASK-1',
    title: 'Thermodynamics Problem Set',
    description: 'Prof. Sharma: "Submit the lab report by 5 PM sharp. Don\'t forget the graphs."',
    source: 'WhatsApp',
    status: 'Pending',
    deadline: addDays(now, 2).toISOString(),
    timestamp: subHours(now, 26),
  },
  {
    id: 'TASK-2',
    title: 'Submit Physics Report',
    description: 'Email from HOD: "Please submit your final year project report."',
    source: 'Gmail',
    status: 'Pending',
    deadline: addDays(now, 5).toISOString(),
    timestamp: subHours(now, 24),
  },
  {
    id: 'TASK-3',
    title: 'Project Proposal Draft',
    description: 'A reminder to self to finish the draft for the new project.',
    source: 'WhatsApp',
    status: 'Done',
    deadline: subDays(now, 2).toISOString(),
    timestamp: subDays(now, 5),
  },
  {
    id: 'TASK-4',
    title: 'EE-201 Lab Submission',
    description: 'From classmate: "Can you send the EE-201 lab files?"',
    source: 'Gmail',
    status: 'Incoming',
    deadline: addDays(now, 10).toISOString(),
    timestamp: subHours(now, 1),
  },
];

export const initialLogs: Log[] = [
  { id: 'LOG-1', timestamp: subHours(now, 2), message: 'Connection established. System nominal.' },
  { id: 'LOG-2', timestamp: subHours(now, 1), message: 'Scanning background services...' },
  { id: 'LOG-3', timestamp: subHours(now, 1), message: 'Syncing with com.hakla.anusmarak' },
];

type PotentialTask = {
  title: string;
  source: 'WhatsApp' | 'Gmail';
  deadlineDays: number;
  description: string;
}
export const newPotentialTasks: PotentialTask[] = [
  { title: 'Data Structures Quiz', source: 'WhatsApp', deadlineDays: 3, description: 'Quiz on trees and graphs.' },
  { title: 'Prepare for Mid-term review', source: 'Gmail', deadlineDays: 7, description: 'Review all notes from the past month.' },
  { title: 'Buy groceries', source: 'WhatsApp', deadlineDays: 1, description: 'Milk, bread, and eggs.' },
];
