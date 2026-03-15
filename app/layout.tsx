import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Global Unity Movement — One World. One Heart.",
  description:
    "A global celebration of culture, peace, and human connection. Launching in Vancouver.",
  openGraph: {
    title: "Global Unity Movement — One World. One Heart.",
    description: "Peace in the world begins with peace in the human heart.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-navy text-off font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
