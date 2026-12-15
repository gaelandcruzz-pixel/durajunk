import type { NextConfig } from "next";

const APEX = "https://durajunk.ca";

// These hosts are attached to the same Vercel project and serve this deployment.
// Apex durajunk.ca and *.vercel.app are intentionally absent so they are not redirected.
const REDIRECT_HOSTS = [
  "durapestjunkremoval.ca",
  "www.durapestjunkremoval.ca",
  "www.durajunk.ca",
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...REDIRECT_HOSTS.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        // Query strings are passed through by Next.js.
        destination: `${APEX}/:path*`,
        permanent: true,
      })),
      {
        source: "/hoarder-cleanout",
        destination: "/services/estate-hoarder-cleanouts",
        permanent: true,
      },
      {
        source: "/services/estate-cleanouts",
        destination: "/services/estate-hoarder-cleanouts",
        permanent: true,
      },
      {
        source: "/services/shed-deck-demolition",
        destination: "/services/demolition",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
