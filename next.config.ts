// import type { NextConfig } from "next";
// import path from "node:path";
// const loaderPath = require.resolve('orchids-visual-edits/loader.js');

// const nextConfig: NextConfig = {
//   experimental: {
//     serverActions: {
//       allowedOrigins: [
//         "3000-153a9d3e-7d8b-4116-b9fb-6741ed530077.orchids.cloud",
//         "3000-153a9d3e-7d8b-4116-b9fb-6741ed530077.proxy.daytona.works",
//         "https://3000-153a9d3e-7d8b-4116-b9fb-6741ed530077.orchids.cloud",
//         "https://3000-153a9d3e-7d8b-4116-b9fb-6741ed530077.proxy.daytona.works",
//         "localhost:3000"
//       ]
//     }
//   },
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: '**',
//       },
//       {
//         protocol: 'http',
//         hostname: '**',
//       },
//     ],
//   },
//   outputFileTracingRoot: path.resolve(__dirname, '../../'),
//   typescript: {
//     ignoreBuildErrors: true,
//   },
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   turbopack: {
//     rules: {
//       "*.{jsx,tsx}": {
//         loaders: [loaderPath]
//       }
//     }
//   }
// }

// export default nextConfig;
// Orchids restart: 1768199603189


import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        "localhost:3000"
      ]
    }
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
