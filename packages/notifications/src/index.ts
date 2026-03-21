export interface NotificationPayload {
  userId: string;
  type: "MESSAGE" | "ORDER" | "LISTING" | "REVIEW" | "SYSTEM" | "PAYOUT";
  title: string;
  body: string;
  link?: string;
  data?: Record<string, unknown>;
}

export async function sendNotification(payload: NotificationPayload): Promise<void> {
  // In production, integrate with push notification service
  console.log(`[Notification] ${payload.type} -> ${payload.userId}: ${payload.title}`);
}

export async function sendBulkNotifications(payloads: NotificationPayload[]): Promise<void> {
  await Promise.all(payloads.map(sendNotification));
}

export function createOrderNotification(
  userId: string,
  orderId: string,
  status: string
): NotificationPayload {
  return {
    userId,
    type: "ORDER",
    title: `Order ${status}`,
    body: `Your order #${orderId.slice(0, 8)} has been ${status.toLowerCase()}.`,
    link: `/orders/${orderId}`,
  };
}

export function createMessageNotification(
  userId: string,
  senderName: string,
  conversationId: string
): NotificationPayload {
  return {
    userId,
    type: "MESSAGE",
    title: "New Message",
    body: `${senderName} sent you a message.`,
    link: `/chat/${conversationId}`,
  };
}
