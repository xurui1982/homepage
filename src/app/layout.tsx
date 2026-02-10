import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Rui Xu",
    default: "Rui Xu",
  },
  description: "Personal homepage of Rui Xu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="alternate" type="application/rss+xml" title="Rui Xu" href="/feed.xml" />
      </head>
      <body className="font-serif text-[16px] leading-[1.6] text-[#111] bg-[#fdfdfd]">
        <div className="container">
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            &copy; {new Date().getFullYear()} Rui Xu
            <span className="footer-sep">&middot;</span>
            <a href="/feed.xml" className="footer-link">RSS</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
