/** Print one named document (RP-400): a print act on the Print
 * standing yields its own document alone, never the screen and
 * never the standing's other documents. The act names its target
 * on the body for the print sheet's duration; the print rules in
 * the view sheet hide every other print document while a target
 * stands, and the name clears on afterprint. */
export function printDocument(target: string): void {
  document.body.dataset.printTarget = target;
  const clear = () => {
    delete document.body.dataset.printTarget;
    window.removeEventListener("afterprint", clear);
  };
  window.addEventListener("afterprint", clear);
  window.print();
}
