"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openChat } from "./chat-widget";

export function OpenChatButton({ label }: { label: string }) {
  return (
    <Button onClick={openChat} aria-haspopup="dialog">
      {label}
      <MessageCircle className="size-4" aria-hidden />
    </Button>
  );
}
