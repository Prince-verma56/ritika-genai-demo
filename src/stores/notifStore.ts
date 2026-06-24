import { create } from "zustand";
import type { NotificationItem } from "../types/domain";

interface NotifStore {
  notifications: NotificationItem[];
  setNotifications: (notifications: NotificationItem[]) => void;
  markRead: (id: string) => void;
}

export const useNotifStore = create<NotifStore>((set) => ({
  notifications: [],
  setNotifications: (notifications) => set({ notifications }),
  markRead: (id) => set((state) => ({
    notifications: state.notifications.map((item) => (
      item.id === id ? { ...item, isRead: true } : item
    ))
  }))
}));
