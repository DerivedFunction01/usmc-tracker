import { useState, type ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";
import { IconButton } from "../primitives/IconButton";
import { Menu, type MenuItem } from "../overlays/Overlay";

export interface ToolbarProps {
  children: ReactNode;
  /** Acts that fold into the overflow menu instead of wrapping. */
  overflowItems?: readonly MenuItem[];
  className?: string;
  ariaLabel?: string;
}

/**
 * One row, owned dimensions (var(--toolbar-h)), never wraps: primary
 * acts render inline and overflow acts group into the kit Menu behind
 * one More button.
 */
export function Toolbar({ children, overflowItems, className = "", ariaLabel }: ToolbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className={`ui-toolbar ${className}`.trim()} role="toolbar" aria-label={ariaLabel}>
      <div className="ui-toolbar-main">{children}</div>
      {overflowItems && overflowItems.length > 0 && (
        <span className="ui-toolbar-overflow">
          <IconButton icon={MoreHorizontal} label="More actions" onClick={() => setMenuOpen((v) => !v)} />
          {menuOpen && (
            <Menu
              items={overflowItems}
              onClose={() => setMenuOpen(false)}
              ariaLabel="More actions"
            />
          )}
        </span>
      )}
    </div>
  );
}
