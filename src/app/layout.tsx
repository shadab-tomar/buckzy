import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import GreetingPreloader from "@/components/ui/components-preloaders-greetings";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Buckzy Payments | Real-Time Cross Border Payment Network",
  description:
    "Buckzy is a cross-border payments network and embedded finance platform. Real-time global payouts, payins, Banking-as-a-Service and Fintech-as-a-Service.",
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#080322",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the pre-paint script below adds intro-run / intro-seen to <html>.
    <html lang="en" className={`${jakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether this view plays the greeting intro (once per session). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(sessionStorage.getItem("bz-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-seen")}else{d.classList.add("intro-run")}}catch(e){document.documentElement.classList.add("intro-seen")}`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-brand px-5 py-3 text-[14px] font-medium text-white transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <GreetingPreloader />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
