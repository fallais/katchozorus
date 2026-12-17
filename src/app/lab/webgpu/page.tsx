import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { WebGpuLab } from "@/presentation/web/lab/WebGpuLab";

export const metadata: Metadata = { title: "WebGPU lab · Katchozorus" };

/** Experiments for the landing page; never served by a production build. */
export default function WebGpuLabPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <WebGpuLab assetsBaseUrl={assetsBaseUrl()} />;
}
