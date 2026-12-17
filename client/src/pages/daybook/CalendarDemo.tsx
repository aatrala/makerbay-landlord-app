import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, KeyRound } from "lucide-react";

const properties = ["Palm Villa", "Bay House", "Hill Cottage"];
const sources = ["Airbnb", "Booking.com", "Vrbo", "Direct"];

// The demo is independent of the signed-in calendar and never queries guest records.
type Stay = [property: number, start: number, nights: number, guest: string, source: number];
const weeks: Stay[][] = [
  [
    [0, 0, 3, "Maya", 0], [0, 4, 3, "Leo", 1],
    [1, 1, 4, "Arun", 2], [1, 5, 2, "Nia", 3],
    [2, 0, 2, "Noah", 3], [2, 3, 4, "Leah", 0],
  ],
  [
    [0, 1, 3, "Asha", 2], [0, 5, 2, "Kai", 0],
    [1, 0, 2, "Iris", 0], [1, 3, 3, "Neel", 1], [2, 2, 3, "Oli", 3], [2, 5, 2, "Eva", 2],
  ],
  [
    [0, 0, 4, "Ravi", 1], [0, 4, 2, "Kim", 3],
    [1, 2, 4, "Mia", 0], [2, 0, 3, "Luis", 2], [2, 4, 3, "Sam", 1],
  ],
];

const shortDate = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarDemo() {
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(0);
  const stays = weeks[((offset % weeks.length) + weeks.length) % weeks.length];
  const [house, first, nights, guest, source] = stays[selected];
  const date = (i: number) => new Date(Date.UTC(2027, 0, 4 + offset * 7 + i));
  const day = (i: number) => shortDate.format(date(i));

  function changeWeek(delta: number) {
    setSelected(0);
    setOffset(value => value + delta);
  }

  return (
    <section id="preview" aria-label="Sample weekly booking calendar" className="db-calendar">
      <div className="db-cal-top">
        <h2><CalendarDays size={24} aria-hidden /> Bookings</h2>
        <span>Sample data</span>
      </div>
      <div className="db-week">
        <strong aria-live="polite">{day(0)} – {day(6)} {date(6).getUTCFullYear()}</strong>
        <button type="button" aria-label="Previous week" onClick={() => changeWeek(-1)}><ArrowLeft size={19} /></button>
        <button type="button" aria-label="Next week" onClick={() => changeWeek(1)}><ArrowRight size={19} /></button>
      </div>
      <div className="db-grid">
        <div className="db-property db-label">Property</div>
        {weekdays.map((label, i) => (
          <div className="db-day" key={label}>{label}<b>{date(i).getUTCDate()}</b></div>
        ))}
        {properties.map((name, i) => (
          <div className="db-property" style={{ gridArea: (i + 2) + " / 1" }} key={name}>{name}</div>
        ))}
        {stays.map(([property, start, length, name, channel], index) => (
          <button key={name} type="button" data-channel={channel} aria-pressed={selected === index}
            style={{ gridColumn: (start + 2) + " / span " + length, gridRow: property + 2 }}
            aria-label={`${name}, ${properties[property]}, ${day(start)} to ${day(start + length)} via ${sources[channel]}`}
            onClick={() => setSelected(index)}>
            {name}
          </button>
        ))}
      </div>
      <div className="db-legend">
        {sources.map((label, i) => <span key={label} data-channel={i}>{label}</span>)}
      </div>
      <div className="db-stay" aria-live="polite" aria-atomic="true">
        <KeyRound aria-hidden />
        <div><strong>{properties[house]} · {guest}</strong>
          <span>{day(first)} – {day(first + nights)} · {sources[source]}</span>
        </div>
        <b>{nights} nights</b>
      </div>
      <p>Select a booking to view details</p>
    </section>
  );
}
