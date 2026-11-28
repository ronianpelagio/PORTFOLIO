import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: process.env.BASEPATH ?? '',
  reactStrictMode: true,
  devIndicators: false,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx']
}

export default nextConfig
