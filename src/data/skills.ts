export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Full Stack Development",
    items: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "PHP"],
  },
  {
    category: "AI Voice Agents",
    items: ["LLM-based Agents", "RAG Systems", "Vapi", "Retell", "LiveKit", "ElevenLabs"],
  },
  {
    category: "Workflow Automation",
    items: ["n8n", "Zapier", "UiPath", "REST APIs", "OpenAI"],
  },
  {
    category: "Core Competencies",
    items: ["Artificial Intelligence", "Model Training", "Agent Development", "Chatbot Development"],
  },
];
