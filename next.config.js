const os = require("os");

/** Collect non-internal IPv4 addresses so changing LAN/DHCP IPs stay allowed in dev. */
const getLocalNetworkIPs = () => {
  try {
    const ips = [];
    const interfaces = os.networkInterfaces();

    for (const entries of Object.values(interfaces)) {
      for (const entry of entries ?? []) {
        if (entry.family === "IPv4" && !entry.internal) {
          ips.push(entry.address);
        }
      }
    }

    return ips;
  } catch {
    return [];
  }
};

const isGithubPages = process.env.GITHUB_PAGES === "true";
const githubPagesBasePath = isGithubPages
  ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio").replace(/\/+$/, "")
  : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: Array.from(
    new Set(["10.163.99.81", "127.0.0.1", ...getLocalNetworkIPs()])
  ),
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
        images: githubPagesBasePath
          ? {
              loader: "custom",
              loaderFile: "./lib/utils.ts",
            }
          : {
              unoptimized: true,
            },
        ...(githubPagesBasePath ? { basePath: githubPagesBasePath } : {}),
        env: {
          NEXT_PUBLIC_BASE_PATH: githubPagesBasePath,
        },
      }
    : {}),
};

module.exports = nextConfig;
