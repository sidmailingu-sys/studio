# **App Name**: AutoKaksha: Mission Control

## Core Features:

- Live Pulse Header: Display a logo with a glow effect, and a dynamic status indicator that shows agent online/offline status using green/red dots and a wave animation.
- Real-time Log Display: Show real-time logs in a terminal-style black box, displaying scrolling text of scanned data and intent detection.
- Dynamic Task Board: Implement a Kanban-style task board with drag-and-drop cards, displaying subject name, source icon, and a dynamic deadline countdown that changes color as the deadline approaches.
- Firestore Integration: Connect to Firebase Firestore using onSnapshot listener to instantly update the UI when new documents are added to the 'tasks' collection.
- Task Assignment: Assign the scanned WhatsApp messages to possible task or subjects using a Large Language Model tool.

## Style Guidelines:

- Background: Deep Space Blue/Black (#0F172A) to provide visual comfort.
- Surface: Use a Deep Blue (#283447) with 80% Opacity for Glassmorphism effect on cards and panels.
- Primary Accent: Neon Cyan (#06B6D4) for 'Scanning' or 'Active' states.
- Alert: Neon Red (#F43F5E) for indicating approaching deadlines.
- Headings: 'Inter' sans-serif font for a clean, modern look. Note: currently only Google Fonts are supported.
- Data/Logs: 'Source Code Pro' monospace font for a coding-inspired feel. Note: currently only Google Fonts are supported.
- Divide the frontend into a 'Live Pulse' header, a 'Live Terminal' side panel, and a main Task Board area.
- Use slide-in animation for new cards appearing on the Task Board and a dynamic wave animation on the status indicator in the header.