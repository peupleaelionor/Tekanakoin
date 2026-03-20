export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  messageType: "TEXT" | "IMAGE" | "AUDIO" | "SYSTEM";
  isRead: boolean;
  createdAt: Date;
}

export interface ChatRoom {
  id: string;
  listingId?: string;
  buyerId: string;
  sellerId: string;
  lastMessageAt: Date;
}

export const CHAT_EVENTS = {
  JOIN_ROOM: "chat:join",
  LEAVE_ROOM: "chat:leave",
  SEND_MESSAGE: "chat:message",
  MESSAGE_RECEIVED: "chat:message:received",
  TYPING_START: "chat:typing:start",
  TYPING_STOP: "chat:typing:stop",
  MESSAGE_READ: "chat:message:read",
  USER_ONLINE: "chat:user:online",
  USER_OFFLINE: "chat:user:offline",
} as const;

export function formatChatTimestamp(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (hours < 24) return `${hours}h`;
  if (days < 7) return `${days}d`;
  return date.toLocaleDateString();
}

export function truncateMessage(message: string, maxLength: number = 50): string {
  if (message.length <= maxLength) return message;
  return message.slice(0, maxLength) + "...";
}
