import type { ReactNode } from "react";

interface BottomSheetProps {
  children: ReactNode;
  /** Show the drag handle at the top */
  hasHandle?: boolean;
  /** Extra CSS classes */
  className?: string;
}

/**
 * Reusable bottom sheet panel with rounded-t-3xl styling.
 * Used for ride selection, booking confirm, and driver overlays.
 */
export function BottomSheet({
  children,
  hasHandle = true,
  className = "",
}: BottomSheetProps) {
  return (
    <div
      className={`bottom-sheet w-full ${className}`}
      data-ocid="bottom_sheet.panel"
    >
      {hasHandle && (
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
        </div>
      )}
      {children}
    </div>
  );
}
