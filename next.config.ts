import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent bundling of tesseract.js so it can find its worker files in Node_modules
  serverExternalPackages: ["tesseract.js"],
};

export default nextConfig;
