import { useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, Building2, CalendarDays, ChartColumn, KeyRound,
  Menu, Plus, RefreshCw, Sparkles, Wallet, Wrench, X,
} from "lucide-react";
import { CalendarDemo } from "./CalendarDemo";
import "./daybook.css";

const features = {
  "Short stays": [
    { icon: CalendarDays, title: "Bookings", body: "Bring direct reservations and channel bookings into one calendar. Check for dates that overlap before you confirm a stay." },
    { icon: Sparkles, title: "Changeovers", body: "Assign the clean after each departure and keep an eye on what still needs doing before check-in." },
    { icon: ChartColumn, title: "Owner reports", body: "Compare occupancy, income and nightly rates by listing. Prepare a monthly statement for each owner." },
  ],
  "Long-term rentals": [
    { icon: KeyRound, title: "Leases", body: "Keep tenants, properties and lease dates together so you can see which unit is let and when a lease ends." },
    { icon: Wallet, title: "Rent payments", body: "Track what’s due, record payments and follow up on outstanding rent. Keep expenses with each property." },
    { icon: Wrench, title: "Maintenance", body: "Let tenants report a repair through their portal, then follow the request through to completion." },
  ],
};

const questions = [
  ["Which calendars can I connect?", "Import and export iCal feeds for Airbnb, Booking.com and Vrbo. You can also record direct bookings."],
  ["Can I manage longer leases too?", "Yes. Keep records of properties, units, tenants and leases alongside short stays. Track rent and expenses, and follow up on maintenance requests through the tenant portal."],
  ["How do I organise cleaning?", "Manage Homestay creates turnover tasks for bookings. Assign a cleaner and track the work between check-out and the next arrival."],
  ["What can I share with property owners?", "Prepare monthly owner statements. Reports also show income, occupancy and average daily rate by listing."],
];

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="db-wrap db-header">
        <a href="#top" className="db-brand" onClick={() => setOpen(false)}>
          <span><Building2 size={24} aria-hidden /></span>Manage Homestay
        </a>
        <div className="db-account">
          <a href="/login">Sign in</a>
          <a href="/signup" className="db-action">Get started <ArrowRight size={19} aria-hidden /></a>
          <button type="button" className="db-mobile" ref={toggle} aria-expanded={open}
            aria-controls="db-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="db-nav" aria-label="Main" data-open={open} onClick={() => setOpen(false)}>
          <a href="#features">Features</a>
          <a href="#preview">Bookings</a>
          <a href="#questions">FAQ</a>
          <a href="/signup" className="db-mobile db-action">Create account <ArrowRight size={18} aria-hidden /></a>
        </nav>
      </div>
    </header>
  );
}

function Features() {
  const [category, setCategory] = useState<keyof typeof features>("Short stays");
  return (
    <section className="db-section" id="features">
      <div className="db-feature-title">
        <h2>Your properties, your way.</h2>
        <div className="db-switch" role="group" aria-label="Property type">
          {(["Short stays", "Long-term rentals"] as const).map(name => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="db-benefits" aria-live="polite">
        {features[category].map(({ icon: Icon, title, body }) => (
          <article key={title}><Icon size={32} aria-hidden /><h3>{title}</h3><p>{body}</p></article>
        ))}
      </div>
    </section>
  );
}

function CreateAccount() {
  return <a href="/signup" className="db-action">Create account <ArrowRight size={20} aria-hidden /></a>;
}

export function Daybook() {
  return (
    <div className="daybook" id="top">
      <a className="db-skip" href="#main">Skip to content</a>
      <div className="db-banner">
        <Header />
        <div className="db-wrap db-hero" id="main" tabIndex={-1}>
          <div className="db-copy">
            <h1>One calendar <br />for every stay.</h1>
            <p>See who’s arriving, schedule cleaning between guests and spot overlapping bookings across your properties.</p>
            <div className="db-actions">
              <CreateAccount />
              <a href="#features">See all features <ArrowDown size={19} aria-hidden /></a>
            </div>
          </div>
          <CalendarDemo />
        </div>
      </div>
      <main>
        <div className="db-strip">
          <div className="db-wrap">
            <span><RefreshCw size={19} aria-hidden />Sync your booking calendars with iCal</span>
            <div><b>Airbnb</b><b>Booking.com</b><b>Vrbo</b></div>
          </div>
        </div>
        <div className="db-wrap">
          <Features />
          <section id="questions" className="db-section db-faq">
            <h2>Common questions</h2>
            <div>{questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <p>{answer}</p>
              </details>
            ))}</div>
          </section>
        </div>
      </main>
      <footer>
        <div className="db-wrap">
          <div><b>Manage Homestay</b><small>© {new Date().getFullYear()} Appa Technologies Pty Ltd</small></div>
          <div className="db-actions"><a href="/login">Sign in</a><CreateAccount /></div>
        </div>
      </footer>
    </div>
  );
}
