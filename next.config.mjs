// The browser only talks to this site. Next.js forwards /api to the Express server,
// so the login cookie belongs to our own domain.
const nextConfig = {
  async rewrites() {
    const api = process.env.API_URL || "http://localhost:5000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
};

export default nextConfig;
