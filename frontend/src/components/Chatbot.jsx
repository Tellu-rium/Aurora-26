import React, { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            width: 320,
            height: 480,
            borderRadius: 12,
            boxShadow: "0 10px 40px rgba(0,0,0,.3)",
            overflow: "hidden",
            zIndex: 9999,
            background: "white",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              background: "#023e8a",
              color: "white",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img
                src="/logos/iste%20logo.png"
                alt="ISTE"
                style={{ width: 36, height: 36, borderRadius: 8 }}
              />
              <div style={{ fontWeight: 700 }}>Aurora Fest Assistant</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setOpen(false)}
                aria-label="Minimize"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: 18,
                }}
              >
                —
              </button>
            </div>
          </div>
          <iframe
            title="Aurora Chatbot"
            src="/assistant/"
            style={{ flex: 1, border: "none", width: "100%", height: "100%" }}
          />
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "#0077c2",
            color: "white",
            border: "none",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <img
            src="/logos/iste%20logo.png"
            alt="ISTE"
            style={{ width: 44, height: 44, borderRadius: 999 }}
          />
        </button>
      )}
    </div>
  );
}
