import { useEffect } from "react";
import { Bot } from "lucide-react";
import { Card } from "@/components/ui/card";

export const ChatbotPanel = () => {
  useEffect(() => {
    if (document.getElementById("bp-inject")) return;

    const script1 = document.createElement("script");
    script1.id = "bp-inject";
    script1.src = "https://cdn.botpress.cloud/webchat/v3.6/inject.js";
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement("script");
    script2.id = "bp-config";
    script2.src = "https://files.bpcontent.cloud/2026/05/14/19/20260514191525-GNUJTB2N.js";
    script2.defer = true;
    document.body.appendChild(script2);

    return () => {
      document.getElementById("bp-inject")?.remove();
      document.getElementById("bp-config")?.remove();
    };
  }, []);

  return (
    <Card className="flex items-center gap-4 p-4">
      <div className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-aiblue/20">
        <Bot className="size-5 text-aiblue" />
        <span className="absolute -right-1 -top-1 size-3 animate-pulse rounded-full bg-emerald-400 ring-2 ring-charcoal" />
      </div>
      <div>
        <p className="font-semibold">RakshakAI Emergency Assistant</p>
        <p className="text-sm text-silver-gray">Online · Click the chat bubble at bottom-right to start.</p>
      </div>
    </Card>
  );
};
