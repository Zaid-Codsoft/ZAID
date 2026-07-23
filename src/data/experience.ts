export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    company: "Turing",
    role: "Sr. Software Engineer",
    location: "Palo Alto, California",
    start: "Apr 2026",
    end: "Present",
    bullets: [
      "Led architecture and development of scalable, AI-powered full-stack applications, driving technical direction and best practices across the engineering team.",
      "Mentored junior engineers and conducted code reviews, improving overall code quality, team velocity, and engineering standards.",
      "Collaborated cross-functionally with product and ML teams to deliver end-to-end features, reducing time-to-production for new AI capabilities.",
    ],
  },
  {
    company: "Turing",
    role: "LLM Engineer",
    location: "Palo Alto, California",
    start: "Sep 2025",
    end: "Mar 2026",
    bullets: [
      "Designed, developed, and deployed applications powered by Large Language Models (LLMs).",
      "Fine-tuned and customized pre-trained models to meet specific business needs and worked on model training.",
      "Integrated LLMs with APIs, databases, and external systems, optimizing performance for latency, cost, and scalability in production environments.",
    ],
  },
  {
    company: "iMobile",
    role: "Full Stack Developer",
    location: "United Kingdom",
    start: "Jun 2022",
    end: "Aug 2025",
    bullets: [
      "Enhanced application performance and user experience by developing and optimizing web features using React and Node.js.",
      "Improved efficiency and reliability of company websites and SaaS platforms through well-structured frontend and backend development.",
      "Designed scalable solutions for data processing and web workflows, increasing overall productivity and maintainability.",
    ],
  },
  {
    company: "Freelancer",
    role: "AI Agent Developer",
    location: "Remote",
    start: "Feb 2021",
    end: "Present",
    bullets: [
      "Developed AI voice and chat agents for customer support and sales, enhancing operational efficiency by 60%, by integrating voice synthesis (TTS) and speech recognition (STT) using ElevenLabs and LiveKit for real-time interaction.",
      "Built multi-channel agents (phone, web, WhatsApp, CRM-integrated), reducing manual tasks by 50%, by automating customer query routing and lead capture with n8n workflows and CRM integration.",
      "Trained and fine-tuned LLM prompts for contextual, business-specific conversations, increasing productivity by 50%, by designing scalable solutions for data processing and workflow automation.",
    ],
  },
];
