"use client";

import type { Chat, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SidebarHeader,
  SidebarInput,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Search } from "lucide-react";
import { format, isToday, isYesterday } from "date-fns";
import { useState, useEffect } from "react";

interface ChatListProps {
  chats: Chat[];
  selectedChat: Chat | null;
  onSelectChat: (chat: Chat) => void;
  loggedInUser: User;
}

const formatTimestamp = (timestamp: number) => {
  if (isToday(timestamp)) {
    return format(timestamp, 'p');
  }
  if (isYesterday(timestamp)) {
    return 'Yesterday';
  }
  return format(timestamp, 'P');
};

export function ChatList({ chats, selectedChat, onSelectChat, loggedInUser }: ChatListProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="h-full bg-zinc-900/40 backdrop-blur-lg border-r border-white/10">
      <SidebarHeader className="border-b border-white/10">
        <div className="flex items-center gap-2 p-2">
            <Avatar>
                <AvatarImage src={loggedInUser.avatar} alt={loggedInUser.name} />
                <AvatarFallback>{loggedInUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <h2 className="font-semibold text-lg">{loggedInUser.name}</h2>
                <span className="text-xs text-muted-foreground">My Account</span>
            </div>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <SidebarInput placeholder="Search chats..." className="pl-8 bg-zinc-800/60 border-white/20" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {chats.map((chat) => {
            const otherUser = chat.users.find((u) => u.id !== loggedInUser.id);
            const lastMessage = chat.messages[chat.messages.length - 1];
            if (!otherUser) return null;
            return (
              <SidebarMenuItem key={chat.id} className="px-2">
                <SidebarMenuButton
                  onClick={() => onSelectChat(chat)}
                  isActive={selectedChat?.id === chat.id}
                  className="w-full h-auto p-2 justify-start"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={otherUser.avatar} alt={otherUser.name} />
                    <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left overflow-hidden">
                    <span className="font-medium truncate">{otherUser.name}</span>
                    <span className="text-xs text-muted-foreground truncate">{lastMessage?.text}</span>
                  </div>
                  {lastMessage && isClient && (
                     <span className="text-xs text-muted-foreground ml-auto whitespace-nowrap">
                        {formatTimestamp(lastMessage.timestamp)}
                     </span>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </div>
  );
}
