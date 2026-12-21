import type { NextConfig } from "next";

// PREVIEW=1 → static export with relative paths (for hosting the preview link)
const preview = process.env.PREVIEW === "1";

const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname;
  } catch {
    return null;
  }
})();

const turbopack: NextConfig["turbopack"] = {
  rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  // in the static preview there is no cache layer: read the local menu
  ...(preview ? { resolveAlias: { "@/lib/products": "./src/lib/products.local.ts" } } : {}),
};

const nextConfig: NextConfig = preview
  ? {
      output: "export",
      assetPrefix: ".",
      images: { loader: "custom", loaderFile: "./src/lib/relative-image-loader.ts" },
      cacheComponents: false,
      partialPrefetching: false,
      turbopack,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      turbopack,
      images: {
        // fotos enviadas pelo painel ficam no Storage do Supabase
        remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : [],
      },
    };

export default nextConfig;
