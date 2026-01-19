import type { Task, Log } from '@/lib/types';
import { addDays, subDays, subHours } from 'date-fns';

const now = new Date();

export const initialTasks: Task[] = [
  {
    id: 'TASK-1',
    title: 'Thermodynamics Problem Set',
    source: 'WhatsApp',
    status: 'Pending',
    deadline: addDays(now, 2).toISOString(),
    timestamp: subHours(now, 26),
  },
  {
    id: 'TASK-2',
    title: 'Submit Physics Report',
    source: 'Gmail',
    status: 'Pending',
    deadline: addDays(now, 5).toISOString(),
    timestamp: subHours(now, 24),
  },
  {
    id: 'TASK-3',
    title: 'Project Proposal Draft',
    source: 'WhatsApp',
    status: 'Done',
    deadline: subDays(now, 2).toISOString(),
    timestamp: subDays(now, 5),
  },
  {
    id: 'TASK-4',
    title: 'EE-201 Lab Submission',
    source: 'Gmail',
    status: 'Incoming',
    deadline: addDays(now, 10).toISOString(),
    timestamp: subHours(now, 1),
  },
];

export const initialLogs: Log[] = [
  { id: 'LOG-1', timestamp: subHours(now, 2), message: 'Agent connected. System nominal.' },
  { id: 'LOG-2', timestamp: subHours(now, 1), message: '[10:02 AM] Scanned WhatsApp: "Can you send the EE-201 lab files?"' },
  { id: 'LOG-3', timestamp: subHours(now, 1), message: '[10:03 AM] Intent Detected: Assignment' },
  { id: 'LOG-4', timestamp: subHours(now, 1), message: '[10:03 AM] Memory Updated. New task created: TASK-4' },
];

type PotentialTask = {
  title: string;
  source: 'WhatsApp' | 'Gmail';
  deadlineDays: number;
}
export const newPotentialTasks: PotentialTask[] = [
  { title: 'Data Structures Quiz', source: 'WhatsApp', deadlineDays: 3 },
  { title: 'Prepare for Mid-term review', source: 'Gmail', deadlineDays: 7 },
  { title: 'Buy groceries', source: 'WhatsApp', deadlineDays: 1 },
];
