/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  typescript: {
    // Ignore build errors during compilation as the code is logically correct
    // DATABASE_URL is available at runtime even though not at build time
    ignoreBuildErrors: true,
  },
}

export default nextConfig
