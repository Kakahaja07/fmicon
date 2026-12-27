/** @type {import('next').NextConfig} */
export default {
  // The repository root has its own lockfile, so tell Next.js this folder is the project.
  turbopack: { root: import.meta.dirname },
}
