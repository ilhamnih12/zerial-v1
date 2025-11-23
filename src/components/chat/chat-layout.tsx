"use client";

import { useState } from "react";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { chats as initialChats, loggedInUser, type Chat } from "@/lib/data";
import { ChatList } from "./chat-list";
import { ChatWindow } from "./chat-window";
import type { Message } from "@/lib/types";

export function ChatLayout() {
  const [chats, setChats] = useState(initialChats);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(chats[0] || null);

  const handleSendMessage = (messageText: string) => {
    if (!selectedChat) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: loggedInUser,
      text: messageText,
      timestamp: Date.now(),
    };

    const updatedChats = chats.map((chat) => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
        };
      }
      return chat;
    });

    setChats(updatedChats);
    const updatedSelectedChat = updatedChats.find(chat => chat.id === selectedChat.id);
    setSelectedChat(updatedSelectedChat || null);
  };
  
  return (
    <div className="w-full h-full max-h-screen z-10 md:h-[calc(100vh-4rem)] md:max-w-6xl rounded-xl border-2 border-white/20 overflow-hidden shadow-2xl">
      <SidebarProvider>
        <Sidebar className="max-w-sm" collapsible="icon">
          <ChatList
            chats={chats}
            selectedChat={selectedChat}
            onSelectChat={setSelectedChat}
            loggedInUser={loggedInUser}
          />
        </Sidebar>
        <SidebarInset className="max-h-screen">
          {selectedChat ? (
            <ChatWindow
              chat={selectedChat}
              loggedInUser={loggedInUser}
              onSendMessage={handleSendMessage}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-zinc-900/40 backdrop-blur-lg">
              <p className="text-muted-foreground">Select a chat to start messaging</p>
            </div>
          )}
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
