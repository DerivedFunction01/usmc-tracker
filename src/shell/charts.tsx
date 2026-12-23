/** Pure offline SVG charts for G-T25 v1.1 Power BI Readiness Analytics Dashboard.
 * Zero external charting libraries, zero CDN calls, crisp vector scaling. */
import React from "react";
import { Button } from "../ui";

export function Sparkline({
  values,
  color = "var(--bi-accent)",
  label,
}: {
  values: number[];
  color?: string;
  label: string;
}) {
  const w = 84;
  const h = 24;
  const pts = values.length >= 2 ? values : [0, 0];
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const span = max - min || 1;
  const stepX = w / (pts.length - 1);
  const coords = pts.map((v, i) => {
    const x = i * stepX;
    const y = h - 3 - ((v - min) / span) * (h - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const area = `0,${h} ${coords.join(" ")} ${w},${h}`;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="gc4-shrink-0"
    >
      <polygon points={area} fill={color} opacity="0.16" />
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MiniClassBar({
  segments,
  label,
  totalShortfalls,
}: {
  segments: { key: string; count: number; color: string }[];
  label: string;
  totalShortfalls?: number;
}) {
  const total = segments.reduce((s, x) => s + x.count, 0);
  if (total <= 0) {
    if (typeof totalShortfalls === "number" && totalShortfalls > 0) {
      return (
        <span className="bi-badge warn" aria-label={label}>
          {totalShortfalls} open
        </span>
      );
    }
    return (
      <span className="bi-badge neutral" aria-label={label}>
        0 open
      </span>
    );
  }
  const w = 88;
  const h = 10;
  let x = 0;
  return (
    <svg
      className="gc4-mini-bar-svg"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
    >
      {segments.map((seg) => {
        if (seg.count <= 0) return null;
        const sw = Math.max(2, (seg.count / total) * w);
        const curX = x;
        x += sw;
        return (
          <rect key={seg.key} x={curX} y={0} width={sw} height={h} fill={seg.color}>
            <title>{`${seg.key}: ${seg.count}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}

export function ReadinessRing({
  value,
  total,
  color = "var(--bi-ok)",
  label,
}: {
  value: number;
  total: number;
  color?: string;
  label: string;
}) {
  const size = 40;
  const stroke = 5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const ratio = total > 0 ? Math.max(0, Math.min(1, value / total)) : 0;
  const pct = Math.round(ratio * 100);
  const offset = circ * (1 - ratio);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      className="gc4-shrink-0"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--bi-grid)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="var(--bi-ink)"
      >
        {total > 0 ? `${pct}%` : "-"}
      </text>
    </svg>
  );
}

export interface ParetoDatum {
  key: string;
  label: string;
  count: number;
}

/** Concise domain-aware label shortening so doc numbers stay unique. */
export function abbreviateAxis(label: string): string {
  const m31 = label.match(/M31.*?shipping document\s*(\d+)/i);
  if (m31) return `M31 SD ${m31[1]}`;
  const dcpKit = label.match(/DCP kit\s*(\d+)/i);
  if (dcpKit) return `DCP kit ${dcpKit[1]}`;
  if (/DCP kits?\s*5301\s*and\s*5103/i.test(label)) return "DCP 5301+5103";
  if (/HAZMAT/i.test(label)) return "HAZMAT";
  if (/GM-1/i.test(label)) return "GM-1 kit";
  if (/GM-2/i.test(label)) return "GM-2 kit";
  if (/Tool Control/i.test(label)) return "Tool Control";
  if (/Tool-room loose/i.test(label)) return "Tool-room";
  if (/F70 container/i.test(label)) return "F70 cont.";
  if (/HMMWV.*24P/i.test(label)) return "HMMWV 24P";
  if (/HMMWV.*BII/i.test(label)) return "HMMWV BII";
  if (/HMMWV.*end item/i.test(label)) return "HMMWV End";
  if (/MTVR.*repair/i.test(label)) return "MTVR Parts";
  if (/MTVR.*end item/i.test(label)) return "MTVR End";
  if (/^\(?\s*no system stated\s*\)?$/i.test(label)) return "Unassigned";
  const arch = label.match(/^ARCH-([A-Z0-9]+)-([A-Z0-9]+)/i);
  if (arch) return `${arch[1]} ${arch[2]}`;
  const cleaned = label.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 18) return cleaned;
  const words = cleaned.split(" ");
  let out = "";
  for (const w of words) {
    const next = out ? `${out} ${w}` : w;
    if (next.length > 18) break;
    out = next;
  }
  return (out || cleaned.slice(0, 18)).replace(/[\s&/\-]+$/, "");
}

export function ParetoChart({
  data,
  barColor,
  emptyText,
  onSelect,
  activeKey,
  chartTitle,
}: {
  data: ParetoDatum[];
  barColor: string;
  emptyText: string;
  onSelect: (key: string) => void;
  activeKey?: string | null;
  chartTitle: string;
}) {
  if (!data.length) {
    return <div className="bi-empty compact">{emptyText}</div>;
  }

  const top = data.slice(0, 8);
  const grandTotal = data.reduce((sum, d) => sum + d.count, 0) || 1;
  const rawMax = Math.max(...top.map((d) => d.count), 1);
  const niceStep = (() => {
    const rough = rawMax / 4;
    if (rough <= 1) return 1;
    const pow = Math.pow(10, Math.floor(Math.log10(rough)));
    const frac = rough / pow;
    if (frac <= 1) return pow;
    if (frac <= 2) return 2 * pow;
    if (frac <= 2.5) return Math.ceil(2.5 * pow);
    if (frac <= 5) return 5 * pow;
    return 10 * pow;
  })();
  const yMax = Math.max(niceStep, Math.ceil(rawMax / niceStep) * niceStep);
  const yTicks: number[] = [];
  for (let v = 0; v <= yMax; v += niceStep) {
    yTicks.push(v);
  }
  const maxVal = yMax;

  const W = 560;
  const H = 268;
  const padL = 74;
  const padR = 44;
  const padT = 28;
  const padB = 82;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const slotW = plotW / top.length;
  const barW = Math.min(44, Math.max(18, slotW * 0.62));

  let running = 0;
  const cumPoints = top.map((d, i) => {
    running += d.count;
    const pct = running / grandTotal;
    const cx = padL + i * slotW + slotW / 2;
    const cy = padT + plotH * (1 - pct);
    return { cx, cy, pct };
  });

  const linePts = cumPoints.map((p) => `${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(" ");
  const y80 = padT + plotH * 0.2;

  return (
    <svg
      className="bi-chart-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={chartTitle}
    >
      {/* Gridlines */}
      {yTicks.map((val) => {
        const t = maxVal > 0 ? val / maxVal : 0;
        const y = padT + plotH * (1 - t);
        return (
          <g key={val}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke="var(--bi-grid)"
              strokeWidth="1"
            />
            <text
              x={padL - 5}
              y={y + 3}
              textAnchor="end"
              fontSize="11"
              fill="var(--bi-ink-muted)"
            >
              {val}
            </text>
            <text
              x={W - padR + 5}
              y={y + 3}
              textAnchor="start"
              fontSize="11"
              fill="var(--bi-ink-muted)"
            >
              {Math.round(t * 100)}%
            </text>
          </g>
        );
      })}

      {/* 80/20 Pareto threshold line */}
      <line
        x1={padL}
        y1={y80}
        x2={W - padR}
        y2={y80}
        stroke="var(--bi-line)"
        strokeWidth="1.25"
        strokeDasharray="4 3"
      />

      {/* Bars */}
      {top.map((d, i) => {
        const bh = Math.max(2, (d.count / maxVal) * plotH);
        const bx = padL + i * slotW + (slotW - barW) / 2;
        const by = padT + plotH - bh;
        const selected = activeKey === d.key;
        const shortLabel = abbreviateAxis(d.label);
        const lx = bx + barW / 2;
        const ly = padT + plotH + 12;

        return (
          <g
            key={d.key}
            role="button"
            tabIndex={0}
            aria-label={`Filter ${d.label}: ${d.count}`}
            onClick={() => onSelect(d.key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(d.key);
              }
            }}
            className="gc4-pointer"
          >
            <rect
              x={bx + barW / 2 - Math.max(barW, 56) / 2}
              y={padT}
              width={Math.max(barW, 56)}
              height={plotH}
              fill="transparent"
            />
            <rect
              x={bx}
              y={by}
              width={barW}
              height={bh}
              rx="3"
              fill={barColor}
              opacity={activeKey && !selected ? 0.42 : 0.92}
              stroke={selected ? "var(--bi-ink)" : "none"}
              strokeWidth={selected ? 1.8 : 0}
            />
            {(() => {
              const labelX = bx + barW / 2;
              const minSegDist = (px: number, py: number): number => {
                let best = Infinity;
                for (let j = 0; j < cumPoints.length; j += 1) {
                  const pt = cumPoints[j];
                  const dDot = Math.hypot(px - pt.cx, py - pt.cy);
                  if (dDot < best) best = dDot;
                  if (j < cumPoints.length - 1) {
                    const q = cumPoints[j + 1];
                    const dx = q.cx - pt.cx;
                    const dy = q.cy - pt.cy;
                    const len2 = dx * dx + dy * dy;
                    const tSeg = len2 > 0 ? Math.max(0, Math.min(1, ((px - pt.cx) * dx + (py - pt.cy) * dy) / len2)) : 0;
                    const sx = pt.cx + tSeg * dx;
                    const sy = pt.cy + tSeg * dy;
                    const dSeg = Math.hypot(px - sx, py - sy);
                    if (dSeg < best) best = dSeg;
                  }
                }
                const d80 = Math.abs(py - y80);
                if (d80 < best) best = d80;
                return best;
              };
              const candidates: number[] = [];
              if (top.length === 1 && bh >= 24) {
                candidates.push(Math.min(padT + plotH - 8, by + 18));
              }
              if (by - 8 >= padT + 11) candidates.push(by - 8);
              if (bh >= 24) candidates.push(by + 16);
              if (bh >= 36) candidates.push(by + 28);
              if (bh >= 24) candidates.push(Math.min(padT + plotH - 8, by + bh / 2 + 4));
              if (bh >= 20) candidates.push(padT + plotH - 7);
              if (by - 18 >= padT + 11) candidates.push(by - 18);
              if (cumPoints[i] && cumPoints[i].cy - 16 >= padT + 11) {
                candidates.push(cumPoints[i].cy - 16);
              }
              if (cumPoints[i] && cumPoints[i].cy + 18 <= padT + plotH - 7) {
                candidates.push(cumPoints[i].cy + 18);
              }
              if (candidates.length === 0) candidates.push(Math.max(padT + 11, by - 6));
              const CLEAR_THRESHOLD = 13.5;
              let labelY = candidates[0];
              let foundClear = false;
              for (const cyCand of candidates) {
                if (minSegDist(labelX, cyCand - 4) >= CLEAR_THRESHOLD && minSegDist(labelX, cyCand) >= CLEAR_THRESHOLD) {
                  labelY = cyCand;
                  foundClear = true;
                  break;
                }
              }
              if (!foundClear) {
                let bestScore = -1;
                for (const cyCand of candidates) {
                  const sc = Math.min(minSegDist(labelX, cyCand - 4), minSegDist(labelX, cyCand));
                  if (sc > bestScore) {
                    bestScore = sc;
                    labelY = cyCand;
                  }
                }
              }
              const insideBar = labelY > by + 4 && labelY < padT + plotH - 2 && bh >= 20;
              return (
                <text
                  x={bx + barW / 2}
                  y={labelY}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={insideBar ? "var(--bi-surface)" : "var(--bi-ink)"}
                  stroke={insideBar ? "none" : "var(--bi-surface)"}
                  strokeWidth={insideBar ? 0 : 3}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {d.count}
                </text>
              );
            })()}
            <text
              x={lx}
              y={ly}
              textAnchor="end"
              fontSize="11"
              fill="var(--bi-ink-muted)"
              transform={`rotate(-26 ${lx} ${ly})`}
            >
              {shortLabel}
            </text>
            <title>{`${d.label}: ${d.count} (${Math.round((d.count / grandTotal) * 100)}%) - click to filter`}</title>
          </g>
        );
      })}

      {/* Cumulative Pareto curve */}
      <polyline
        points={linePts}
        fill="none"
        stroke="var(--bi-line)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {cumPoints.map((p, i) => (
        <circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r="3.2"
          fill="var(--bi-surface)"
          stroke="var(--bi-line)"
          strokeWidth="1.8"
        />
      ))}

      {/* Right-aligned pill badge strictly above plot area - zero bar collision */}
      <g aria-hidden="true">
        <rect
          x={W - padR - 88}
          y={4}
          width={88}
          height={16}
          rx={8}
          fill="var(--bi-surface)"
          stroke="var(--bi-line)"
          strokeWidth="1"
        />
        <line
          x1={W - padR - 80}
          y1={12}
          x2={W - padR - 68}
          y2={12}
          stroke="var(--bi-line)"
          strokeWidth="1.4"
          strokeDasharray="3 2"
        />
        <text
          x={W - padR - 63}
          y={15}
          fontSize="11"
          fontWeight="700"
          fill="var(--bi-line)"
        >
          80% Pareto
        </text>
      </g>
    </svg>
  );
}

export interface VarianceDatum {
  id: string;
  label: string;
  onHand: number;
  required: number;
}

export function StackedVarianceChart({
  data,
  onSelect,
}: {
  data: VarianceDatum[];
  onSelect: (itemId: string) => void;
}) {
  if (!data.length) {
    return (
      <div className="bi-empty compact">
        No items in the active slice carry both numeric on-hand quantity and required quantity
        values. Honest absence: no estimated OH/REQ ratio is plotted.
      </div>
    );
  }

  const rows = data.slice(0, 8);
  const maxTotal = Math.max(...rows.map((r) => Math.max(r.required, r.onHand)), 1);
  const W = 560;
  const rowH = 26;
  const padT = 24;
  const padB = 10;
  const padL = 212;
  const padR = 54;
  const H = padT + rows.length * rowH + padB;
  const plotW = W - padL - padR;

  return (
    <svg
      className="bi-chart-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="On-hand versus required quantity variance bars"
    >
      {/* Legend */}
      <rect x={padL} y="4" width="10" height="8" rx="2" fill="var(--bi-ok)" />
      <text x={padL + 14} y="11" fontSize="11" fill="var(--bi-ink-muted)">On hand</text>
      <rect x={padL + 74} y="4" width="10" height="8" rx="2" fill="var(--bi-bad)" />
      <text x={padL + 88} y="11" fontSize="11" fill="var(--bi-ink-muted)">Shortfall gap (REQ − OH)</text>

      {rows.map((r, i) => {
        const y = padT + i * rowH;
        const ohW = (Math.max(0, r.onHand) / maxTotal) * plotW;
        const gap = Math.max(0, r.required - r.onHand);
        const gapW = (gap / maxTotal) * plotW;
        const baseName = r.label.length > 20 ? `${r.label.slice(0, 19)}…` : r.label;
        const lbl = `${r.id}: ${baseName}`;
        return (
          <g
            key={r.id}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${r.id} ${r.label}: on hand ${r.onHand}, required ${r.required}`}
            onClick={() => onSelect(r.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(r.id);
              }
            }}
            className="gc4-pointer"
          >
            <text
              x={padL - 8}
              y={y + 13}
              textAnchor="end"
              fontSize="11"
              fill="var(--bi-ink)"
            >
              {lbl}
            </text>
            <rect
              x={padL}
              y={y + 4}
              width={plotW}
              height="12"
              rx="3"
              fill="var(--bi-surface-alt)"
              stroke="var(--bi-grid)"
              strokeWidth="0.7"
            />
            {ohW > 0 && (
              <rect
                x={padL}
                y={y + 4}
                width={ohW}
                height="12"
                rx="3"
                fill="var(--bi-ok)"
              />
            )}
            {gapW > 0 && (
              <rect
                x={padL + ohW}
                y={y + 4}
                width={gapW}
                height="12"
                rx="2"
                fill="var(--bi-bad)"
              />
            )}
            <text
              x={padL + plotW + 6}
              y={y + 13}
              fontSize="11"
              fontWeight="700"
              fill="var(--bi-ink)"
            >
              {r.onHand}/{r.required}
            </text>
            <title>{`${r.id} ${r.label}: OH ${r.onHand} vs REQ ${r.required} (gap ${gap})`}</title>
          </g>
        );
      })}
    </svg>
  );
}

export interface DistDatum {
  key: string;
  label: string;
  count: number;
  color: string;
}

export function DistributionBars({
  items,
  activeKey,
  onSelect,
  emptyText,
}: {
  items: DistDatum[];
  activeKey: string | null;
  onSelect: (key: string) => void;
  emptyText: string;
}) {
  if (!items.length) return <div className="bi-empty compact">{emptyText}</div>;
  const maxVal = Math.max(...items.map((x) => x.count), 1);

  return (
    <div className="bi-dist-list">
      {items.map((d) => {
        const pct = Math.max(2, (d.count / maxVal) * 100);
        const active = activeKey === d.key;
        return (
          <Button
            key={d.key}
            variant="ghost"
            size="compact"
            className={active ? "bi-dist-btn active" : "bi-dist-btn"}
            onClick={() => onSelect(d.key)}
            title={`${d.label}: ${d.count} - click to cross-filter`}
          >
            <span className="bi-dist-label">{d.label}</span>
            <span className="bi-dist-track">
              <span
                className="bi-dist-fill"
                style={{ display: "block", width: `${pct}%`, background: d.color }}
              />
            </span>
            <span className="bi-dist-count">{d.count}</span>
          </Button>
        );
      })}
    </div>
  );
}
