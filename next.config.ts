import type { NextConfig } from "next"

const config: NextConfig = {
  async rewrites() {
    return [{ source: "/docs/:slug.md", destination: "/md/:slug" }]
  },
}

export default config
