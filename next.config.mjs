/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Add your Supabase storage host once buckets exist:
      // { protocol: "https", hostname: "<project-ref>.supabase.co" },
    ],
  },
};

export default nextConfig;
