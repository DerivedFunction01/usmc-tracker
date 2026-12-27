import { Children, cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

export interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, error, className = "", children }: FieldProps) {
  const generatedId = useId();
  /* The member owns the label-to-control association: when the caller
     names no htmlFor, the Field mints an id, points its label at it,
     and stamps it on a single child control that carries no id of its
     own, so every consuming surface inherits a named control. */
  const controlId = htmlFor ?? generatedId;
  let control = children;
  if (!htmlFor && Children.count(children) === 1) {
    const only = Children.only(children);
    if (isValidElement(only) && !(only.props as { id?: string }).id) {
      control = cloneElement(only as ReactElement<{ id?: string }>, { id: controlId });
    }
  }
  return (
    <div className={`ui-field ${className}`.trim()}>
      <label className="ui-field-label" htmlFor={controlId}>
        {label}
      </label>
      {control}
      {error ? (
        <span className="ui-field-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="ui-field-hint">{hint}</span>
      ) : null}
    </div>
  );
}
