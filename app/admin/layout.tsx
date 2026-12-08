// Admin layout enforcing noindex/nofollow metadata for all /admin routes.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin | Casa Luxe",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="bg-white min-h-screen pt-20">{children}</div>;
}
