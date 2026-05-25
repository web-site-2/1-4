"use client";

import { useEffect } from "react";
import { weddingData } from "@/config/weddingData";

/*
 * USE NOTIFICATION HOOK
 * Requests browser notification permission on mount.
 * Sends a reminder notification every 24 hours.
 * Edit the message text in weddingData.ts → notification
 */

export function useNotification() {
  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    const requestAndSchedule = async () => {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") return;

      const sendNotification = () => {
        const target = new Date(weddingData.weddingDate).getTime();
        const diff   = target - Date.now();
        if (diff <= 0) return;

        const days  = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);

        try {
          new Notification(weddingData.notification.title, {
            body: `${weddingData.notification.bodyTemplate} ${days} يوم و${hours} ساعة ❤️`,
            icon: "/images/bride.jpg",
          });
        } catch (e) {
          console.log("Notification error:", e);
        }
      };

      /* Send after 5 seconds for first visit, then every 24 hours */
      setTimeout(sendNotification, 5000);
      const interval = setInterval(sendNotification, 24 * 60 * 60 * 1000);
      return () => clearInterval(interval);
    };

    requestAndSchedule();
  }, []);
}
