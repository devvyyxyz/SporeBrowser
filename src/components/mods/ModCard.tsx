import { AlertTriangle } from "lucide-react";
import type { Mod } from "../../api/types.ts";

interface ModCardProps {
  mod: Mod;
  onDownload: (mod: Mod) => void;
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

function formatDate(value: Date | null): string {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) return "—";
  return value.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function formatDownloads(value: number | null): string {
  return value == null ? "—" : value.toLocaleString();
}

export default function ModCard({ mod, onDownload }: ModCardProps) {
  const warnings = modWarnings(mod);

  return (
    <article className="mod-card">
      <div className="mod-card-body">
        <div className="mod-card-title">
          <a href={mod.repoUrl} target="_blank" rel="noreferrer">{mod.displayName}</a>
          {warnings.map((warning) => (
            <span className="mod-badge" key={warning.key} title={warning.detail}>
              <AlertTriangle size={12} aria-hidden="true" />
              {warning.label}
            </span>
          ))}
        </div>
        <p className="mod-desc">{mod.description || "No description provided."}</p>
        <p className="mod-meta">
          <span>By <a href={`https://github.com/${mod.author}`} target="_blank" rel="noreferrer">{mod.author}</a></span>
          <span aria-hidden="true">·</span>
          <span>Version {mod.version || "—"}</span>
          <span aria-hidden="true">·</span>
          <span>Updated {formatDate(mod.publishedAt)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatDownloads(mod.downloads)} downloads</span>
        </p>
      </div>
      <div className="mod-card-actions">
        <button
          type="button"
          className="btn sm"
          disabled={!mod.downloadUrl}
          title={mod.downloadUrl ? undefined : "No downloadable release"}
          onClick={() => onDownload(mod)}
        >
          Download
        </button>
        <a className="btn sm blue" href={mod.repoUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {mod.projectUrl && (
          <a className="btn sm" href={mod.projectUrl} target="_blank" rel="noreferrer">
            Website
          </a>
        )}
      </div>
    </article>
  );
}
