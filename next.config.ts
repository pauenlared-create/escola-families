import type { NextConfig } from "next";

// Web estàtica: es genera a out/ i es pot servir des de qualsevol allotjament.
// Sense servidor no hi ha optimització automàtica d'imatges; les de public/ ja van comprimides.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
