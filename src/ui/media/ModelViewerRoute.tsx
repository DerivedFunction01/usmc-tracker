import React, { useEffect } from "react";
import { X } from "lucide-react";
import { IconButton } from "../primitives/IconButton";
import { ModelViewer, type ModelViewerProps } from "./ModelViewer";

/** The model viewer standing on its own route: a full-viewport
 * surface whose one Close act (button or Escape) is the return.
 * The inline viewer keeps its own Expand form for embedded use. */
export function ModelViewerRoute({
  title,
  onClose,
  notice,
  ...viewerProps
}: ModelViewerProps & { title: string; onClose: () => void; notice?: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Escape peels one layer: while the viewer's fullscreen form
        // stands, the key exits fullscreen (the viewer's own act) and
        // the route stays; only a bare route closes.
        if (document.querySelector('[data-testid="viewer-fullscreen-dialog"]')) return;
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div className="ui-mv-route" role="dialog" aria-modal="true" aria-label={title}>
      <div className="ui-mv-route-head">
        <span className="ui-mv-route-title">{title}</span>
        <IconButton icon={X} label="Close" onClick={onClose} />
      </div>
      <div className="ui-mv-route-body">
        {notice}
        <ModelViewer {...viewerProps} />
      </div>
    </div>
  );
}
