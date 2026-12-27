const path = require("path");

const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: false },
  outputFileTracingExcludes: { "*": ["./.next/diagnostics/**/*"] },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias["@firebase/firestore$"] = path.resolve(
        __dirname,
        "node_modules/@firebase/firestore/dist/index.esm.js",
      );
    }
    return config;
  },
};

module.exports = nextConfig;
