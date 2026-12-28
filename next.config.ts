import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old project pages now live as cards on the chip.
  async redirects() {
    return [
      ...["sunny", "osteosarcoma-cnn", "rookie-robotics", "phosphobuddy", "cotrade"].map((slug) => ({
        source: `/work/${slug}`,
        destination: `/#${slug}`,
        permanent: false,
      })),
      { source: "/work/:slug*", destination: "/#projects", permanent: false },
    ];
  },
};

export default nextConfig;
