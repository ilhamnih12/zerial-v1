"use client";

import type { Chat, User } from "@/lib/types";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Info, Phone, Video } from "lucide-react";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";

interface ChatWindowProps {
  chat: Chat;
  loggedInUser: User;
  onSendMessage: (message: string) => void;
}

export function ChatWindow({ chat, loggedInUser, onSendMessage }: ChatWindowProps) {
  const otherUser = chat.users.find((u) => u.id !== loggedInUser.id);

  if (!otherUser) {
    return (
      <div className="flex h-full items-center justify-center bg-background/80 backdrop-blur-xl">
        <p className="text-muted-foreground">Chat partner not found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background/10">
      <header className="flex items-center justify-between p-2 border-b bg-background/80 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="md:hidden" />
          <Avatar>
            <AvatarImage src={otherUser.avatar} alt={otherUser.name} />
            <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">{otherUser.name}</h3>
            <p className="text-xs text-muted-foreground">
                {otherUser.online ? "Online" : "Offline"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Video className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Info className="h-5 w-5" />
          </Button>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto">
        <MessageList messages={chat.messages} loggedInUser={loggedInUser} />
      </div>
      <footer className="p-4 bg-background/80 backdrop-blur-xl border-t shrink-0">
        <MessageInput onSendMessage={onSendMessage} />
      </footer>
    </div>
  );
}
