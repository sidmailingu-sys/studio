'use client';

import { useEffect, useState } from 'react';
import { addDays } from 'date-fns';
import { TaskCard } from './task-card';
import { initialTasks, newPotentialTasks } from '@/lib/mock-data';
import type { Task, TaskStatus } from '@/lib/types';

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTasks((prevTasks) => {
        if (Math.random() > 0.5 && newPotentialTasks.length > 0) {
          const taskDetails =
            newPotentialTasks[Math.floor(Math.random() * newPotentialTasks.length)];
          const newTask: Task = {
            id: `TASK-${Date.now()}`,
            title: taskDetails.title,
            description: taskDetails.description,
            source: taskDetails.source,
            deadline: addDays(new Date(), taskDetails.deadlineDays).toISOString(),
            status: 'Incoming',
            timestamp: new Date(),
          };
          return [...prevTasks, newTask];
        }
        return prevTasks;
      });
    }, 10000); 

    return () => clearInterval(intervalId);
  }, []);
  
  const activeTasks = tasks
    .filter((task) => task.status !== 'Done')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  return (
    <section className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6 pt-8">
          <h2 className="text-xl font-heading text-gray-200">ACTIVE TASKS</h2>
          <button className="text-sm text-primary hover:text-white transition">View All</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
        {activeTasks.map((task, index) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            animationDelay={`${index * 0.2}s`}
          />
        ))}
      </div>
    </section>
  );
}
