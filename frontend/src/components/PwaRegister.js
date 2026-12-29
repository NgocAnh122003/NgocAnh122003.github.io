"use client";

import { useEffect } from "react";

// Đăng ký service worker (public/sw.js) để web mở nhanh và xem lại được khi mất mạng
export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
