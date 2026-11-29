"use client";

import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const email = "angelagrcz92@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section container contact-section" id="contact">
      <div className="contact-panel">
        <div className="contact-content">
          <span className="eyebrow">CONTACT</span>

          <h2>
            Let&apos;s make something{" "}
            <span className="text-gradient">together</span>
          </h2>

          <p>
            Feel free to reach out about internships, projects, or shared
            interests—my inbox is always open.
          </p>

          <div className="contact-button-wrapper">
            <button
              className="button button-primary"
              type="button"
              onClick={copyEmail}
            >
              {copied ? "Hi!" : "Say hello!"}
              <span aria-hidden="true">☺</span>
            </button>

            <span className="contact-copy-hint">
              {copied ? "Email copied" : "Copy my email"}
            </span>
          </div>
        </div>

        <div className="contact-links">
          <a href="#" aria-label="GitHub profile">
            GitHub <span>↗</span>
          </a>

          <a href="#" aria-label="LinkedIn profile">
            LinkedIn <span>↗</span>
          </a>

          <a href="mailto:angelagrcz92@gmail.com">
            Email <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}