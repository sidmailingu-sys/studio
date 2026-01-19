'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { AppHeader } from '@/components/app-header';
import { DynamicBackground } from '@/components/dynamic-background';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  deadline: z.date({
    required_error: 'A deadline is required.',
  }),
});

type TaskFormValues = z.infer<typeof taskSchema>;

export default function PlannerPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      deadline: new Date(),
    },
  });

  function onSubmit(data: TaskFormValues) {
    console.log('New Task Submitted:', data);
    toast({
      title: 'Task Created!',
      description: `Task "${data.title}" has been added.`,
    });
    form.reset();
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden">
      <DynamicBackground />
      <div className="ambient-glow animate-blob top-0 left-0"></div>
      <div className="ambient-glow animate-blob bottom-0 right-0" style={{background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)', animationDelay: '2s'}}></div>
      
      <AppHeader />

      <main className="flex-1 overflow-auto p-10 pt-0">
        <div className="flex items-center justify-between mb-6 pt-8">
            <h2 className="text-xl font-heading text-gray-200">DAILY PLANNER</h2>
            <Link href="/">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-6">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    classNames={{
                        head_cell: "text-muted-foreground rounded-md w-full font-normal text-sm",
                        cell: "h-12 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent/50 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                        day: "h-12 w-full p-0 font-normal aria-selected:opacity-100",
                        day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                        day_today: "bg-primary/20 text-accent-foreground",
                    }}
                />
            </div>
            <div className="glass-card p-6">
                <h3 className="font-heading text-lg mb-4 text-white/90">Add New Task</h3>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-400">Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="E.g., Finish project proposal" {...field} className="bg-black/20 border-white/10" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-400">Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Add more details..." {...field} className="bg-black/20 border-white/10" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="deadline"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel className="text-gray-400">Deadline</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full pl-3 text-left font-normal bg-black/20 border-white/10 hover:bg-black/30",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(field.value, "PPP")
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 glass-card" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">Add Task</Button>
                    </form>
                </Form>
            </div>
        </div>
      </main>
    </div>
  );
}
