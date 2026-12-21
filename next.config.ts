import type { NextConfig } from "next";

// The Cornell domain is the canonical home of the site (served by GitHub Pages).
const canonicalOrigin =
  process.env.SITE_CANONICAL_ORIGIN ?? "https://ai-ready-workforce.ai.cornell.edu";
const isGithubPages = process.env.GITHUB_PAGES === "true";
const githubPagesBasePath = process.env.GITHUB_PAGES_BASE_PATH ?? "";
// Vercel sets VERCEL_ENV to production, preview or development.
const vercelEnv = process.env.VERCEL_ENV;
const imageConfig = {
  qualities: [75, 90],
};

const nextConfig: NextConfig = isGithubPages
  ? {
      output: "export",
      trailingSlash: true,
      images: {
        ...imageConfig,
        unoptimized: true,
      },
      ...(githubPagesBasePath
        ? {
            assetPrefix: `${githubPagesBasePath}/`,
            basePath: githubPagesBasePath,
          }
        : {}),
    }
  : {
      images: imageConfig,
      async redirects() {
        // The production Vercel copy (ai-ready-workforce.vercel.app) sends every
        // visitor and crawler to the same page on the Cornell domain, so search
        // engines index one site instead of two. Preview deployments stay
        // browsable for reviewing pull requests.
        if (vercelEnv === "production") {
          return [
            {
              source: "/:path*",
              destination: `${canonicalOrigin}/:path*`,
              permanent: true,
            },
          ];
        }
        return [
          {
            source: "/concepts/variant-b/:path*",
            destination: `${canonicalOrigin}/`,
            permanent: false,
          },
        ];
      },
      async headers() {
        // Keep pull-request previews and local builds out of search results.
        return [
          {
            source: "/:path*",
            headers: [{ key: "X-Robots-Tag", value: "noindex" }],
          },
        ];
      },
    };

export default nextConfig;
