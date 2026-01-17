/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['typeorm', 'sqlite3'],
  },
  images: {
    domains: ['localhost', 'images.unsplash.com', 'assets.fcsapi.com', 'cdn.pixabay.com'],
  },
  webpack: (config) => {
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      'bufferutil': 'commonjs bufferutil',
      'typeorm': 'commonjs typeorm',
      'sqlite3': 'commonjs sqlite3',
      '@sap/hana-client/extension/Stream': 'commonjs @sap/hana-client/extension/Stream',
      'react-native-sqlite-storage': 'commonjs react-native-sqlite-storage',
    });
    return config;
  },
}

module.exports = nextConfig
