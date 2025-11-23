export type User = {
  id: string;
  name: string;
  avatar: string;
  online?: boolean;
};

export type Message = {
  id: string;
  sender: User;
  text: string;
  timestamp: number;
};

export type Chat = {
  id: string;
  users: User[];
  messages: Message[];
};
