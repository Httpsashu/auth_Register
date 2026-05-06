import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "18px 12px",
        color: "rgba(255, 255, 255, 0.7)",
        borderTop: "1px solid rgba(255, 255, 255, 0.10)",
        marginTop: "auto",
        background: "rgba(7, 10, 18, 0.35)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ fontSize: 13, letterSpacing: 0.2 }}>
        <span style={{ color: "rgba(255,255,255,0.75)" }}> &copy; This made with &hearts; </span>
        <a
          href="https://httpsashu.netlify.app/"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "#2ee9a6",
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          Httpsashu
        </a> . 2026
      </div>
    </footer>
  );
}
