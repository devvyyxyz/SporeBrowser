import { useEffect } from "react";
import { AlertTriangle, Download } from "lucide-react";
import type { Mod } from "../../api/types.ts";

interface DownloadDialogProps {
  mod: Mod;
  onClose: () => void;
}

function modWarnings(mod: Mod) {
  return [
    mod.isExperimental && {
      key: "experimental",
      label: "Experimental",
      detail: "This mod is experimental. It may contain bugs or cause unintended behavior.",
    },
    mod.requiresGalaxyReset && {
      key: "galaxy",
      label: "Galaxy reset required",
      detail: "This mod requires a galaxy reset, which erases your saved games.",
    },
    mod.causesSaveDataDependency && {
      key: "saves",
      label: "Save data dependency",
      detail: "This mod causes save data dependency. Uninstalling it may corrupt or damage your saved games.",
    },
  ].filter(Boolean);
}

export default function DownloadDialog({ mod, onClose }: DownloadDialogProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mod-download-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="mod-download-title">{mod.displayName}</h3>
        <p className="modal-text">
          Download <code>{mod.downloadName}</code> and install it with the Spore ModAPI Easy Installer.
          See the <a href="https://launcherkit.sporecommunity.com/" target="_blank" rel="noreferrer">installation guide</a> for details.
        </p>
        <ul className="modal-warnings">
          {modWarnings(mod).map((warning) => <li key={warning.key}>{warning.detail}</li>)}
        </ul>
        <div className="modal-actions">
          <button type="button" className="btn sm" onClick={onClose}>Cancel</button>
          <a className="btn sm blue" href={mod.downloadUrl ?? "#"} download onClick={onClose}>
            <Download size={16} aria-hidden="true" />
            Download mod
          </a>
        </div>
      </div>
    </div>
  );
}
