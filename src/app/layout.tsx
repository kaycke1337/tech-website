import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Company - Innovative Solutions for Your Business",
  description: "Leading technology company offering web development, mobile apps, cloud solutions, AI/ML, cybersecurity, and data analytics services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
