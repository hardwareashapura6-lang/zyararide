import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  /** Optional header rendered above main content */
  header?: ReactNode;
  /** Remove inner padding from main content area */
  noPadding?: boolean;
  /** Extra classes on the inner content wrapper */
  className?: string;
  /** Hide footer (for map-heavy screens) */
  hideFooter?: boolean;
}

/**
 * Mobile-first shell — max-w-sm centered, full-height, white background.
 * Matches the ZyaraRide design: clean white, rounded card treatment.
 */
export function Layout({
  children,
  header,
  noPadding = false,
  className = "",
  hideFooter = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center">
      <div className="relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg">
        {/* Optional header */}
        {header && (
          <header className="bg-card border-b border-border px-5 py-4 flex items-center justify-between shrink-0 shadow-xs">
            {header}
          </header>
        )}

        {/* Main scrollable content */}
        <main
          className={`flex-1 flex flex-col overflow-y-auto ${noPadding ? "" : "p-4"} ${className}`}
        >
          {children}
        </main>

        {/* Branding footer */}
        {!hideFooter && (
          <footer className="bg-muted/40 border-t border-border px-5 py-2 text-center shrink-0">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Built with caffeine.ai
              </a>
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}
