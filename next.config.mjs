/** @type {import('next').NextConfig} */
const nextConfig = {
  // 'output: export' removed — deploying to Vercel for dynamic CMS support.
  // Vercel handles Next.js natively; static export would block real-time Directus updates.
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
