"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Paperclip, Send, Smile } from "lucide-react";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
}

const FormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

const emojis = ["😀", "😂", "😍", "🤔", "🥳", "😭", "🙏", "👍"];

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      message: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    onSendMessage(data.message);
    form.reset();
  }

  const handleEmojiSelect = (emoji: string) => {
    const currentMessage = form.getValues("message");
    form.setValue("message", currentMessage + emoji);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1 relative">
              <FormControl>
                <Textarea
                  placeholder="Type a message..."
                  className="pr-20 resize-none bg-zinc-800/60 border-white/20"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      form.handleSubmit(onSubmit)();
                    }
                  }}
                  {...field}
                />
              </FormControl>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
                 <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                      <Smile className="h-5 w-5 text-muted-foreground" />
                      <span className="sr-only">Add emoji</span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-2">
                    <div className="grid grid-cols-4 gap-2">
                      {emojis.map((emoji) => (
                        <Button
                          key={emoji}
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEmojiSelect(emoji)}
                          className="text-xl"
                        >
                          {emoji}
                        </Button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                    <Paperclip className="h-5 w-5 text-muted-foreground" />
                    <span className="sr-only">Attach file</span>
                </Button>
              </div>
            </FormItem>
          )}
        />
        <Button type="submit" size="icon" className="rounded-full shrink-0 bg-white text-black hover:bg-gray-200">
          <Send className="h-5 w-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </Form>
  );
}
