import { useRef } from "react";
import { usePacks } from "../core/ports";

/** The pack import controls, one canonical form wherever an
 * import act stands: each button fires its own file input, so
 * the act the operator chooses is the act that runs, in every
 * drawer and surface state. The import path itself is the
 * packs port's; this component owns only the controls. */
export function PackImportButtons({ buttonClassName }: { buttonClassName?: string }) {
  const packs = usePacks();
  const recordsRef = useRef<HTMLInputElement>(null);
  const assetsRef = useRef<HTMLInputElement>(null);

  const pick = async (
    event: React.ChangeEvent<HTMLInputElement>,
    kind: "records" | "assets"
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (kind === "records") {
      await packs.importRecordsPack(file);
    } else {
      await packs.importAssetPack(file);
    }
  };

  return (
    <>
      <button type="button" className={buttonClassName} onClick={() => recordsRef.current?.click()}>
        Import records pack
      </button>
      <button type="button" className={buttonClassName} onClick={() => assetsRef.current?.click()}>
        Import asset pack
      </button>
      <input ref={recordsRef} type="file" accept=".zip" hidden data-pack-kind="records"
        onChange={(e) => void pick(e, "records")} />
      <input ref={assetsRef} type="file" accept=".zip" hidden data-pack-kind="assets"
        onChange={(e) => void pick(e, "assets")} />
    </>
  );
}
