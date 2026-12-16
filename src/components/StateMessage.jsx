import React from "react";

// Shared empty / error block.
export default function StateMessage({ title, children, action }) {
  return (
    <div className="state" role="status">
      <h2 className="state-title">{title}</h2>
      {children && <p className="state-text">{children}</p>}
      {action}
    </div>
  );
}
