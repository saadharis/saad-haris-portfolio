import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saad Haris | P.Eng | AI Consultant",
  description: "P.Eng, MMA, and Microsoft Certified Fabric Engineer bridging the gap between complex data systems and actionable AI insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
