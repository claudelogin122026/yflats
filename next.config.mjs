/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally.
// Only for `next dev`: during a production build it would start a local runtime that isn't needed.
if (process.argv.includes('dev')) {
  const { initOpenNextCloudflareForDev } = await import('@opennextjs/cloudflare');
  initOpenNextCloudflareForDev();
}
