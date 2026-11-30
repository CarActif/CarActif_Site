import React from "react";
import "./AgentAvatar.css";

export function initiales(prenom, nom) {
  const p = (prenom || "").trim()[0] || "";
  const n = (nom || "").trim()[0] || "";
  return (p + n).toUpperCase() || "CA";
}

// Photo de l'agent, ou bulle avec ses initiales si pas de photo (ou photo cassée).
export default function AgentAvatar({ src, prenom, nom, className = "", alt }) {
  const [casse, setCasse] = React.useState(false);
  const full = `${prenom || ""} ${nom || ""}`.trim();
  if (src && !casse) {
    return <img src={src} alt={alt ?? full} className={className} onError={() => setCasse(true)} />;
  }
  return (
    <span className={`agent-initiales ${className}`} role="img" aria-label={alt ?? full}>
      <span aria-hidden="true">{initiales(prenom, nom)}</span>
    </span>
  );
}
