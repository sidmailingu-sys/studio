'use server';
/**
 * @fileOverview This file defines a Genkit flow to automatically assign tasks from scanned WhatsApp messages using a Large Language Model.
 *
 * - assignTasksFromWhatsAppMessages - A function that handles the task assignment process.
 * - AssignTasksFromWhatsAppMessagesInput - The input type for the assignTasksFromWhatsAppMessages function.
 * - AssignTasksFromWhatsAppMessagesOutput - The return type for the assignTasksFromWhatsAppMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssignTasksFromWhatsAppMessagesInputSchema = z.object({
  message: z.string().describe('The WhatsApp message content to be assigned to a task.'),
});
export type AssignTasksFromWhatsAppMessagesInput = z.infer<typeof AssignTasksFromWhatsAppMessagesInputSchema>;

const AssignTasksFromWhatsAppMessagesOutputSchema = z.object({
  task: z.string().describe('The task or subject the message is assigned to.'),
  confidence: z.number().describe('The confidence level of the assignment (0-1).'),
});
export type AssignTasksFromWhatsAppMessagesOutput = z.infer<typeof AssignTasksFromWhatsAppMessagesOutputSchema>;

export async function assignTasksFromWhatsAppMessages(input: AssignTasksFromWhatsAppMessagesInput): Promise<AssignTasksFromWhatsAppMessagesOutput> {
  return assignTasksFromWhatsAppMessagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assignTasksFromWhatsAppMessagesPrompt',
  input: {schema: AssignTasksFromWhatsAppMessagesInputSchema},
  output: {schema: AssignTasksFromWhatsAppMessagesOutputSchema},
  prompt: `You are a task assignment expert. Your job is to analyze WhatsApp messages and automatically assign them to a relevant task or subject.

Analyze the following message and assign it to a task or subject. Provide a confidence level (0-1) for your assignment.

Message: {{{message}}}

Respond with a JSON object containing the task and confidence level. Make sure the task field is not null or empty string.

Example:
{
  "task": "Thermodynamics Homework",
  "confidence": 0.95
}`,
});

const assignTasksFromWhatsAppMessagesFlow = ai.defineFlow(
  {
    name: 'assignTasksFromWhatsAppMessagesFlow',
    inputSchema: AssignTasksFromWhatsAppMessagesInputSchema,
    outputSchema: AssignTasksFromWhatsAppMessagesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
