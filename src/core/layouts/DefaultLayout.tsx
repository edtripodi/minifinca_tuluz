import type { ReactNode } from "react";

import { Footer } from "@core/components/Footer";
import { Navbar } from "@core/components/Navbar";

type Props = {
  children: ReactNode;
};

/**
 * Chrome de la página. La raíz no lleva `overflow-hidden` ni altura fija: la
 * landing scrollea en el body, que es el contenedor del que depende la navbar
 * sticky para pegarse.
 */
export const DefaultLayout = ({ children }: Props) => (
  <div className="flex min-h-[100dvh] flex-col">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);
