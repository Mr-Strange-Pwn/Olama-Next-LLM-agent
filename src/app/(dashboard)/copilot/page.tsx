import { Copilot } from "@/features/ai-copilot/copilot";

export default function CopilotPage() {
  return <div className="space-y-5"><header><h1 className="text-3xl font-bold">AI Copilot</h1><p className="muted mt-2">Ask questions about product and customer support workflows.</p></header><Copilot /></div>;
}
