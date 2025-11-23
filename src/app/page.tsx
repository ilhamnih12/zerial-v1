import { ChatLayout } from "@/components/chat/chat-layout";

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center bg-[url('/bg.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50" />
      <ChatLayout />
    </main>
  );
}
