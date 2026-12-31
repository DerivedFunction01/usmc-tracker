import { forwardRef, type InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import { Icon } from "../Icon";

export type SearchFieldSize = "default" | "compact";

type SearchFieldAttrs = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "aria-label">;

export interface SearchFieldProps extends SearchFieldAttrs {
  /** Accessible name for the field (the member carries no visible label). */
  label: string;
  size?: SearchFieldSize;
  mono?: boolean;
}

/**
 * The kit's one search field: the magnifier stands inside the field's
 * own border, at the leading edge, sized with the field (16px at the
 * default height, 14px compact) — icon and input are one unit, one
 * border, one height from the row-height scale. Surfaces never compose
 * an external icon beside a bare input; they consume this member.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, size = "default", mono = false, className = "", ...rest },
  ref,
) {
  const cls = [
    "ui-search-field",
    size === "compact" ? "ui-search-field-compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls}>
      <Icon as={Search} size={size === "compact" ? 14 : 16} className="ui-search-field-icon" />
      <input
        ref={ref}
        type="text"
        inputMode="search"
        aria-label={label}
        className={`ui-search-field-input${mono ? " ui-mono" : ""}`}
        {...rest}
      />
    </span>
  );
});
