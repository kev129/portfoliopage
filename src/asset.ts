// Files in /public are served under Vite's base path (/portfoliopage/ in production).
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
