import React from "react";

export default function FormCard({ title, subtitle, children }) {
  return (
    <section className="card">
      <div className="cardHead">
        <h1 className="cardTitle">{title}</h1>
        {subtitle ? <p className="cardSub">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
