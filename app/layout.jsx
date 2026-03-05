import "./globals.css";

// Next.js App Router root layout
export const metadata = {
  title: "Kamrul Hasan Portfolio",
  description:
    "Portfolio of Kamrul Hasan Miazi - Web Developer specializing in React, Next.js, and the MERN stack.",
  icons: {
    icon: "/logo.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
