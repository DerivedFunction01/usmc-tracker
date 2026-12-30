import { useEffect, type CSSProperties } from "react";

/** The blank-slate shell frame, in the owner's locked layout
 * (2026-12-30): a VS Code workbench form. Every region stands
 * empty; features are added one at a time under the rebuild.
 * The shell holds no data state and no navigation state: the
 * title stands in the Title Bar, the pack component carries
 * status only, and no keyboard shortcuts exist anywhere in
 * the frame. Desktop and tablet widths only; no below-desktop
 * form stands. A side bar never scrolls with the page: each
 * bar carries its own contained scrolling for its own
 * children. */

const frameStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  overflow: "hidden",
  background: "var(--bg)",
  color: "var(--text)",
};

const titleBarStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  minHeight: 40,
  padding: "0 12px",
  background: "var(--surface)",
  borderBottom: "1px solid var(--border)",
  flex: "0 0 auto",
};

const titleStyle: CSSProperties = {
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const commandCenterStyle: CSSProperties = {
  flex: "1 1 auto",
  display: "flex",
  justifyContent: "center",
};

const searchStyle: CSSProperties = {
  width: "min(560px, 100%)",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  color: "var(--text)",
  padding: "4px 10px",
};

const slotStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  minWidth: 0,
};

const middleStyle: CSSProperties = {
  display: "flex",
  flex: "1 1 auto",
  minHeight: 0,
};

const activityBarStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  width: 48,
  flex: "0 0 auto",
  background: "var(--surface)",
  borderRight: "1px solid var(--border)",
  overflow: "hidden",
};

const activityTopStyle: CSSProperties = {
  flex: "1 1 auto",
  overflowY: "auto",
};

const activitySettingsStyle: CSSProperties = {
  flex: "0 0 auto",
  minHeight: 48,
  borderTop: "1px solid var(--border)",
};

const sideBarStyle: CSSProperties = {
  width: 260,
  flex: "0 0 auto",
  background: "var(--surface)",
  overflowY: "auto",
  minHeight: 0,
};

const primarySideBarStyle: CSSProperties = {
  ...sideBarStyle,
  borderRight: "1px solid var(--border)",
};

const secondarySideBarStyle: CSSProperties = {
  ...sideBarStyle,
  borderLeft: "1px solid var(--border)",
};

const centerStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  minWidth: 0,
  minHeight: 0,
};

const editorAreaStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  minHeight: 0,
};

const tabsStyle: CSSProperties = {
  minHeight: 35,
  flex: "0 0 auto",
  background: "var(--surface)",
  borderBottom: "1px solid var(--border)",
};

const breadcrumbsStyle: CSSProperties = {
  minHeight: 26,
  flex: "0 0 auto",
  borderBottom: "1px solid var(--border)",
};

const editorContentStyle: CSSProperties = {
  flex: "1 1 auto",
  overflowY: "auto",
  minHeight: 0,
};

const panelStyle: CSSProperties = {
  height: 200,
  flex: "0 0 auto",
  background: "var(--surface)",
  borderTop: "1px solid var(--border)",
  overflowY: "auto",
};

const statusBarStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  minHeight: 26,
  padding: "0 12px",
  flex: "0 0 auto",
  background: "var(--surface)",
  borderTop: "1px solid var(--border)",
  color: "var(--text-muted)",
};

export function App() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.setAttribute("data-polarity", "day");
    document.documentElement.style.colorScheme = "light";
    document.title = "Inventory Tracker";
  }, []);

  return (
    <div className="ui-frame" style={frameStyle} data-region="frame">
      <header style={titleBarStyle} data-region="title-bar">
        <div style={slotStyle} data-region="title-menu" />
        <span style={titleStyle} data-region="title">
          Inventory Tracker
        </span>
        <div style={commandCenterStyle} data-region="command-center">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search"
            style={searchStyle}
          />
        </div>
        <div style={slotStyle} data-region="layout-controls" />
        <div style={slotStyle} data-region="window-buttons" />
      </header>

      <div style={middleStyle}>
        <nav style={activityBarStyle} data-region="activity-bar" aria-label="Activity">
          <div style={activityTopStyle} data-region="activity-bar-main" />
          <div style={activitySettingsStyle} data-region="activity-bar-settings" />
        </nav>

        <aside style={primarySideBarStyle} data-region="primary-side-bar" />

        <div style={centerStyle}>
          <main style={editorAreaStyle} data-region="editor-area">
            <div style={tabsStyle} data-region="editor-tabs" />
            <div style={breadcrumbsStyle} data-region="editor-breadcrumbs" />
            <div style={editorContentStyle} data-region="editor-content" />
          </main>
          <section style={panelStyle} data-region="panel" />
        </div>

        <aside style={secondarySideBarStyle} data-region="secondary-side-bar" />
      </div>

      <footer style={statusBarStyle} data-region="status-bar">
        <span data-region="pack-status">No pack mounted</span>
      </footer>
    </div>
  );
}
