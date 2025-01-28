// next.config.mjs
var nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "live.staticflickr.com",
        port: "",
        pathname: "/**"
      }
    ]
  },
  productionBrowserSourceMaps: true
};
var next_config_default = nextConfig;
export {
  next_config_default as default
};
