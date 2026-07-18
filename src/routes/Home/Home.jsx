import { useState } from "react";

// useState is what requires this specific route to hydrate rather than
// just sit as static HTML — the modal's open/closed state has to become
// "live" in the browser after the server's initial (closed) render.
export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>DocChat</div>
      </header>

      <main style={styles.hero}>
        <h1 style={styles.h1}>A chat assistant that knows your files</h1>
        <p style={styles.subtitle}>
          Upload documents, ask questions, get streamed answers grounded in your
          own knowledge base.
        </p>
        <button
          style={styles.primaryButton}
          onClick={() => setIsModalOpen(true)}
        >
          Continue with Google
        </button>
      </main>

      <section style={styles.features}>
        <Feature
          title="Streamed replies"
          desc="Answers appear as they're generated."
        />
        <Feature title="Image aware" desc="Attach images directly in chat." />
        <Feature
          title="Private by default"
          desc="Sign in to see your own chats."
        />
      </section>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={styles.overlay}
          onClick={() => setIsModalOpen(false)}
        >
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <p style={styles.modalTitle}>Sign in to continue</p>
            {/* Real link, not a JS handler — plain browser navigation to
                the backend's OAuth kick-off route. No JS required for the
                actual sign-in step, only for opening/closing this modal. */}
            <a href="/auth/google" style={{ textDecoration: "none" }}>
              <button style={{ ...styles.primaryButton, width: "100%" }}>
                Continue with Google
              </button>
            </a>
            <button
              style={styles.cancelButton}
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div style={styles.featureCard}>
      <p style={styles.featureTitle}>{title}</p>
      <p style={styles.featureDesc}>{desc}</p>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "sans-serif",
    maxWidth: 720,
    margin: "0 auto",
    padding: "0 1.5rem",
  },
  header: { padding: "1.5rem 0", fontWeight: 600 },
  brand: { fontSize: 18 },
  hero: { textAlign: "center", padding: "3rem 0 3.5rem" },
  h1: { fontSize: 28, margin: "0 0 12px" },
  subtitle: {
    color: "#555",
    maxWidth: 420,
    margin: "0 auto 24px",
    lineHeight: 1.6,
  },
  primaryButton: {
    height: 42,
    padding: "0 20px",
    fontSize: 14,
    borderRadius: 6,
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "#fff",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    paddingBottom: "3rem",
  },
  featureCard: { border: "1px solid #eee", borderRadius: 10, padding: "1rem" },
  featureTitle: { fontWeight: 600, fontSize: 14, margin: "0 0 4px" },
  featureDesc: { fontSize: 13, color: "#666", margin: 0 },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modal: {
    background: "#fff",
    padding: "2rem",
    borderRadius: 10,
    minWidth: 300,
  },
  modalTitle: { marginTop: 0, fontSize: 15 },
  cancelButton: {
    marginTop: 8,
    width: "100%",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#666",
  },
};
