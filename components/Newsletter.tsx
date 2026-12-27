export default function Newsletter() {
  const contact = "newsfahumu@gmail.com";
  const open = Date.now() < new Date("2027-01-16T00:00:00+01:00").getTime();
  return <section className="newsletter" id="newsletter" aria-labelledby="newsletter-title">
    <div><span className="eyebrow">THE FAHUMU LETTER</span>
      <h2 id="newsletter-title">Africa in focus. In your inbox.</h2>
      <p>Follow Fahamu News and keep the stories that matter close.</p>
    </div>
    <div className="newsletter-signup">
      {open && contact ? <>
        <a className="newsletter-action" href={`mailto:${contact}?subject=${encodeURIComponent("The Fahumu Letter subscription")}&body=${encodeURIComponent("Please add me to The Fahumu Letter newsletter. My email address is the address I am writing from.")}`}>Request email signup ↗</a>
        <small>Send us an email to request a subscription. You can ask us to remove you at any time. Available through 15 January 2027.</small>
      </> : <small>Temporary email signup has ended.</small>}
      <a className="newsletter-feed" href="/feed.xml">Follow the RSS feed ↗</a>
      <small>Use your preferred RSS reader to follow new stories without registering.</small>
    </div>
  </section>;
}
