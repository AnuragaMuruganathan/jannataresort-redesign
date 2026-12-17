/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
};
export default nextConfig;
