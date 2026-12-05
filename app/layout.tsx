import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Forma — visual site studio", description: "Design and manage your site in Forma." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }