export type TaskStatus = 'Incoming' | 'Pending' | 'Done';

export type Task = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  source: 'WhatsApp' | 'Gmail';
  status: TaskStatus;
  timestamp: Date;
};

export type Log = {
  id: string;
  timestamp: Date;
  message: string;
};
