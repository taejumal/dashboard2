/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep Turbopack scoped to this Next.js app instead of the parent folder.
  turbopack: {
    root: process.cwd(),
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
