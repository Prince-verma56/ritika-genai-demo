import { api } from "./api";
import type { NotificationItem } from "../types/domain";

export async function fetchNotifications() {
  const { data } = await api.get<NotificationItem[]>("/notifications");
  return data;
}

export async function markNotificationAsRead(id: string) {
  const { data } = await api.patch<NotificationItem>(`/notifications/${id}/read`);
  return data;
}

