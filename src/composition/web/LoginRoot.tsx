"use client";

import dynamic from "next/dynamic";

/** The panel reads the browser's language and saved settings, so it only renders in the browser. */
const LoginEntry = dynamic(() => import("./LoginEntry"), { ssr: false });

export function LoginRoot() {
  return <LoginEntry />;
}
