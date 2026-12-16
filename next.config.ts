import type { NextConfig } from "next";

const shared: NextConfig = {
  reactStrictMode: true,
};

const server: NextConfig = {
  ...shared,
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
};

/**
 * The demo is a static export for GitHub Pages. With no server behind it, it leaves out the route
 * handlers (the only `.ts` files that Next would route) and cached components, which need one.
 */
const staticDemo: NextConfig = {
  ...shared,
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  pageExtensions: ["tsx"],
};

export default process.env.NEXT_PUBLIC_EDITION === "demo" ? staticDemo : server;
