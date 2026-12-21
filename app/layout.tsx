import "./globals.css";
import "@fontsource-variable/inter/standard.css";
import { Frame } from "@/components/frame";
export const metadata = {
  icons: { icon: "/icon.svg" },
  title: { default: "Felix UI", template: "%s · Felix UI" },
  description: "Explore interactive React components for compact interfaces.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme!=='light')}catch{}",
          }}
        />
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
