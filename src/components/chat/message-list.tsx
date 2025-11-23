"use client";

import { useEffect, useRef } from "react";
import type { Message, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from 'date-fns';

interface MessageListProps {
  messages: Message[];
  loggedInUser: User;
}

export function MessageList({ messages, loggedInUser }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="p-4 space-y-4">
      {messages.map((message, index) => {
        const isSender = message.sender.id === loggedInUser.id;
        const showAvatar = index === 0 || messages[index - 1].sender.id !== message.sender.id;

        return (
          <div
            key={message.id}
            className={cn(
              "flex items-end gap-2",
              isSender ? "justify-end" : "justify-start"
            )}
          >
            {!isSender && (
              <div className="w-8 shrink-0">
                {showAvatar && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.sender.avatar} alt={message.sender.name} />
                    <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            )}
            <div className="group relative">
                <div
                    className={cn(
                    "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg text-sm",
                    isSender
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-card text-card-foreground rounded-bl-none"
                    )}
                >
                    <p>{message.text}</p>
                </div>
                <div className="invisible group-hover:visible text-xs text-muted-foreground absolute p-1 whitespace-nowrap
                 top-1/2 -translate-y-1/2" style={isSender ? { right: '105%' } : { left: '105%' }}>
                    {format(message.timestamp, 'p')}
                </div>
            </div>
            
            {isSender && (
              <div className="w-8 shrink-0">
                 {showAvatar && (
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={message.sender.avatar} alt={message.sender.name} />
                        <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
              </div>
            )}
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}
