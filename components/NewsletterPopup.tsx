"use client";
import { useEffect, useRef } from "react";

const closesAt = new Date("2027-01-16T00:00:00+01:00").getTime();
const storageKey = "fahamu-brief-dismissed-until";
const week = 7 * 24 * 60 * 60 * 1000;

export default function NewsletterPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element || Date.now() >= closesAt) return;
    try {
      if (Number(localStorage.getItem(storageKey) || 0) > Date.now()) return;
    } catch { /* Storage may be disabled. */ }
    const timer = window.setTimeout(() => {
      if (Date.now() < closesAt && document.visibilityState === "visible" && !element.open) element.showModal();
    }, 5000);
    return () => { window.clearTimeout(timer); if (element.open) element.close(); };
  }, []);
  function rememberClose() {
    try { localStorage.setItem(storageKey, String(Date.now() + week)); } catch { /* Storage may be disabled. */ }
  }
  return <dialog ref={dialog} className="brief-dialog" aria-labelledby="brief-popup-title" aria-describedby="brief-popup-description"
    onClose={rememberClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div className="brief-dialog-content">
      <button className="brief-close" type="button" aria-label="Close newsletter invitation" onClick={() => dialog.current?.close()}>×</button>
      <span className="eyebrow">THE FAHUMU LETTER</span>
      <h2 id="brief-popup-title">Africa in focus.<br/><em>In your inbox.</em></h2>
      <p id="brief-popup-description">Get African news and context that matter. Request your place on The Fahumu Letter by email.</p>
      <a className="newsletter-action" href={`mailto:newsfahumu@gmail.com?subject=${encodeURIComponent("The Fahumu Letter subscription")}&body=${encodeURIComponent("Please add me to The Fahumu Letter newsletter. My email address is the address I am writing from.")}`} onClick={() => dialog.current?.close()}>Request email signup ↗</a>
      <button className="brief-later" type="button" onClick={() => dialog.current?.close()}>Maybe later</button>
      <small>Send a request from your email app. You can unsubscribe at any time.</small>
    </div>
  </dialog>;
}
