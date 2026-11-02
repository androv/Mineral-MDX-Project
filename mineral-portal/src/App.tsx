import { MDXProvider } from "@mdx-js/react";
import { MineralComponents } from "./components/MineralComponents";
import Testing from "./content/whitepapers/testing.mdx";

export default function App() {
  return (
    // Lienzo Principal: Usamos todo el espacio y mantenemos el gradiente
    <div className="min-h-screen bg-m-gradient-base px-4 py-8 md:px-12 md:py-16 flex justify-center">
      {/* Contenedor puramente estructural, sin colores, sombras ni bordes. 
          Aumentamos a max-w-4xl para aprovechar más espacio horizontal. */}
      <main className="w-full max-w-4xl transition-colors duration-300">
        <MDXProvider components={MineralComponents}>
          <Testing />
        </MDXProvider>
      </main>
    </div>
  );
}
