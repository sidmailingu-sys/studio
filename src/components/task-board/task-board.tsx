'use client';

import { useEffect, useState } from 'react';
import { addDays } from 'date-fns';
import { TaskColumn } from './task-column';
import { initialTasks, newPotentialTasks } from '@/lib/mock-data';
import type { Task, TaskStatus } from '@/lib/types';

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  useEffect(() => {
    // Simulate real-time updates from Firestore
    const intervalId = setInterval(() => {
      setTasks((prevTasks) => {
        const taskDetails =
          newPotentialTasks[Math.floor(Math.random() * newPotentialTasks.length)];
        const newTask: Task = {
          id: `TASK-${Date.now()}`,
          title: taskDetails.title,
          source: taskDetails.source,
          deadline: addDays(new Date(), taskDetails.deadlineDays).toISOString(),
          status: 'Incoming',
          timestamp: new Date(),
        };

        const updatedTasks = [...prevTasks, newTask];
        const pendingTasks = updatedTasks.filter((t) => t.status === 'Pending');
        
        // Occasionally move a task from Pending to Done
        if (Math.random() > 0.7 && pendingTasks.length > 0) {
          const taskToComplete = pendingTasks[0];
          return updatedTasks.map((t) =>
            t.id === taskToComplete.id ? { ...t, status: 'Done' } : t
          );
        }
        
        return updatedTasks;
      });
    }, 10000); // New task or update every 10 seconds

    return () => clearInterval(intervalId);
  }, []);
  
  const getTasksByStatus = (status: TaskStatus) => {
    return tasks
      .filter((task) => task.status === status)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <TaskColumn title="Incoming" tasks={getTasksByStatus('Incoming')} />
      <TaskColumn title="Pending" tasks={getTasksByStatus('Pending')} />
      <TaskColumn title="Done" tasks={getTasksByStatus('Done')} />
    </div>
  );
}
