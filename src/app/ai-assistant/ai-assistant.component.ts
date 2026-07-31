import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../services/appointment.service';
import { Router } from '@angular/router';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  suggestions?: string[];
}

@Component({
  selector: 'app-ai-assistant',
  templateUrl: './ai-assistant.component.html'
  // styleUrls: ['./ai-assistant.component.scss']
})
export class AiAssistantComponent implements OnInit {
  isOpen = false;
  userInput = '';
  messages: Message[] = [
    {
      sender: 'ai',
      text: 'Hello! I am your AI HMIS Assistant. How can I help you today? You can ask me how to book an appointment, search for schedules, or simulate voice booking!',
      timestamp: new Date(),
      suggestions: [
        'How do I book an appointment?',
        'Show cancelled appointments',
        'Book for Ravi Kumar tomorrow at 10 AM'
      ]
    }
  ];

  constructor(
    private appointmentService: AppointmentService,
    private router: Router
  ) {}

  ngOnInit() {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage(text?: string) {
    const messageText = text || this.userInput;
    if (!messageText.trim()) return;

    // Add user message
    this.messages.push({
      sender: 'user',
      text: messageText,
      timestamp: new Date()
    });

    if (!text) this.userInput = '';

    // Simulate AI Processing
    setTimeout(() => {
      this.processAIResponse(messageText);
    }, 800);
  }

  processAIResponse(query: string) {
    const q = query.toLowerCase();
    let reply = '';
    let suggestions: string[] = [];

    if (q.includes('how') && q.includes('book')) {
      reply = `To book an appointment, follow these simple steps:
1. Click on the **"Book New Appointment"** button.
2. Select or register the patient.
3. Choose the medical department.
4. Select your preferred doctor.
5. Pick an available date and time slot, then confirm!`;
      suggestions = ['Go to Booking Page', 'Who is available today?'];
    } 
    else if (q.includes('cancelled') || q.includes('show cancelled')) {
      reply = `🔍 **Natural Language Search Activated:** I have filtered the dashboard to show only **Cancelled** appointments.`;
      // We can trigger a mock filter event or navigate
      this.router.navigate(['/']);
      suggestions = ['Show upcoming appointments', 'Show today\'s queue'];
    }
    else if (q.includes('ravi') && q.includes('tomorrow')) {
      reply = `🎙️ **Voice Booking Simulation:**
I have parsed your request!
• **Patient:** Ravi Kumar (New Patient)
• **Doctor:** Dr. Sarah Jenkins (Cardiology)
• **Date:** Tomorrow
• **Time:** 10:00 AM

Would you like me to pre-fill the booking form with these details?`;
      suggestions = ['Yes, pre-fill form', 'Cancel'];
    }
    else if (q.includes('yes, pre-fill')) {
      reply = `Perfect! Redirecting you to the booking wizard with pre-filled details...`;
      setTimeout(() => {
        this.isOpen = false;
        this.router.navigate(['/book-appointment']);
      }, 1500);
    }
    else if (q.includes('unavailable') || q.includes('slot already booked')) {
      reply = `⚠️ **Smart Suggestion:**
Dr. Sarah Jenkins is fully booked at 10:00 AM tomorrow. 
However, **Dr. James Wilson** (Neurology) or **Dr. Alisha Patel** (Dermatology) have open slots around that time. Would you like to switch to one of them?`;
      suggestions = ['Switch to Dr. James Wilson', 'Select another time'];
    }
    else {
      reply = `I received your query: "${query}". In the future, this will connect directly to our LLM backend to perform real-time actions, semantic searches, and voice processing!`;
      suggestions = ['How do I book an appointment?', 'Show cancelled appointments'];
    }

    this.messages.push({
      sender: 'ai',
      text: reply,
      timestamp: new Date(),
      suggestions
    });
  }
}
