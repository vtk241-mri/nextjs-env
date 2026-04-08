"use client";

import { useEffect } from "react";

export default function ClientLogger() {
  useEffect(() => {
    console.log(
      "Client NEXT_PUBLIC_ENV_WELCOME:",
      process.env.NEXT_PUBLIC_ENV_WELCOME,
    );
  }, []);

  return null;
}
