import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./(site)/globals.css";
import { Toaster } from "react-hot-toast";
import BackgroundCanvas from "./_components/background-canvas";
import ServiceWorkerRegister from "./_components/sw-register";
import { siteUrl } from "./seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Nexfound", template: "%s | Nexfound" },
  applicationName: "Nexfound",
  category: "Technology Services",
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/nexfound-rounded.ico", sizes: "16x16 32x32 48x48 64x64" },
      { url: "/nexfound-rounded.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/nexfound-rounded.ico",
  },
  referrer: "origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="m-0 p-0 relative min-h-screen bg-[#000000] text-[#F5F5F7] font-sans antialiased overflow-x-hidden selection:bg-white/20 selection:text-white">
        <BackgroundCanvas />

        <ServiceWorkerRegister />
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              duration: 5000,
              style: {
                background: "rgba(10, 10, 12, 0.96)",
                color: "#F5F5F7",
                padding: "16px 22px",
                borderRadius: "14px",
                fontSize: "14px",
                fontWeight: "600",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 24px rgba(255, 255, 255, 0.08)",
              },
              iconTheme: {
                primary: "#10B981",
                secondary: "#030305",
              },
            },
            error: {
              duration: 5000,
              style: {
                background:
                  "linear-gradient(135deg, rgba(30, 15, 15, 0.95) 0%, rgba(15, 8, 8, 0.98) 100%)",
                color: "#ffc9c9",
                padding: "16px 22px",
                borderRadius: "14px",
                fontSize: "14px",
                fontWeight: "600",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(239, 68, 68, 0.35)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
              },
              iconTheme: {
                primary: "#ef4444",
                secondary: "#ffffff",
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
