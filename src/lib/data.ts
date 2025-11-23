import type { Chat, User } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', avatar: 'https://picsum.photos/seed/1/40/40', online: true },
  { id: 'user-2', name: 'Bob', avatar: 'https://picsum.photos/seed/2/40/40', online: false },
  { id: 'user-3', name: 'Charlie', avatar: 'https://picsum.photos/seed/3/40/40', online: true },
  { id: 'user-4', name: 'David', avatar: 'https://picsum.photos/seed/4/40/40', online: false },
  { id: 'user-5', name: 'Eve', avatar: 'https://picsum.photos/seed/5/40/40', online: true },
  { id: 'user-6', name: 'Frank', avatar: 'https://picsum.photos/seed/6/40/40', online: true },
];

export const loggedInUser = users[0];

export const chats: Chat[] = [
  {
    id: 'chat-1',
    users: [users[0], users[1]],
    messages: [
      { id: 'msg-1', sender: users[1], text: 'Hey Alice!', timestamp: Date.now() - 1000 * 60 * 60 * 24 },
      { id: 'msg-2', sender: users[0], text: 'Hi Bob! How are you?', timestamp: Date.now() - 1000 * 60 * 60 * 23 },
      { id: 'msg-3', sender: users[1], text: "I'm good, thanks! Just working on the new project. You?", timestamp: Date.now() - 1000 * 60 * 50 },
      { id: 'msg-4', sender: users[0], text: "Same here. It's going well!", timestamp: Date.now() - 1000 * 60 * 45 },
    ],
  },
  {
    id: 'chat-2',
    users: [users[0], users[2]],
    messages: [
      { id: 'msg-5', sender: users[2], text: 'Morning! Got a minute to review the designs?', timestamp: Date.now() - 1000 * 60 * 60 * 2 },
      { id: 'msg-6', sender: users[0], text: 'Sure, send them over.', timestamp: Date.now() - 1000 * 60 * 58 },
    ],
  },
  {
    id: 'chat-3',
    users: [users[0], users[3]],
    messages: [
      { id: 'msg-7', sender: users[3], text: 'Lunch today?', timestamp: Date.now() - 1000 * 60 * 60 * 4 },
      { id: 'msg-8', sender: users[0], text: "Can't today, sorry! Maybe tomorrow?", timestamp: Date.now() - 1000 * 60 * 60 * 3.5 },
    ],
  },
  {
    id: 'chat-4',
    users: [users[0], users[4]],
    messages: [
      { id: 'msg-9', sender: users[4], text: 'Did you see the latest update? It looks amazing!', timestamp: Date.now() - 1000 * 60 * 60 * 48 },
    ],
  },
  {
    id: 'chat-5',
    users: [users[0], users[5]],
    messages: [
      { id: 'msg-10', sender: users[5], text: 'Let\'s catch up later this week.', timestamp: Date.now() - 1000 * 60 * 60 * 72 },
      { id: 'msg-11', sender: users[0], text: 'Sounds good!', timestamp: Date.now() - 1000 * 60 * 60 * 71 },
    ],
  },
];
