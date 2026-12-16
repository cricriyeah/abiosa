import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Final hosting is shared (Apache + PHP, no Node): `next build` writes plain files to out/.
  // Cache Components and Partial Prefetching do not support static exports.
  output: "export",
  // /privacidad/index.html instead of /privacidad.html, so Apache serves it without rewrites
  trailingSlash: true,
};

export default nextConfig;
