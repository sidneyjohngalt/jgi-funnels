"use client";

import { useEffect, useState } from "react";
import type { RecentBooking } from "@/app/api/recent-bookings/route";
import s from "./toasts.module.css";

/**
 * "Recently booked" pop-up on the booking step. Shows only what /api/recent-bookings returns: real, unnamed
 * bookings on the live site; labelled samples on previews. One at a time, every few seconds, at most four a visit.
 */
export default function BookingToasts() {
  const [items, setItems] = useState<RecentBooking[]>([]);
  const [sample, setSample] = useState(false);
  const [i, setI] = useState(-1);
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    fetch("/api/recent-bookings")
      .then((r) => r.json())
      .then((d: { mode: string; items: RecentBooking[] }) => {
        setItems(d.items ?? []);
        setSample(d.mode === "sample");
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!items.length || closed) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    let hideT: number | undefined;
    const showNext = () => {
      if (n >= Math.min(4, items.length)) return;
      setI(n % items.length);
      setShown(true);
      n += 1;
      hideT = window.setTimeout(() => setShown(false), reduce ? 6000 : 5000);
    };
    const first = window.setTimeout(showNext, 3500);
    const every = window.setInterval(showNext, 11000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
      window.clearTimeout(hideT);
    };
  }, [items, closed]);

  if (!items.length || i < 0 || closed) return null;
  const b = items[i];
  return (
    <div className={`${s.toast} ${shown ? s.in : ""}`} role="status" aria-live="polite" aria-hidden={!shown}>
      <span className={s.dot} aria-hidden="true" />
      <p>
        {sample ? <span className={s.tag}>Preview sample</span> : null}
        <strong>{b.who}</strong> booked a call about a <strong>{b.seat} seat</strong>
        <span className={s.ago}>{b.ago}</span>
      </p>
      <button type="button" className={s.close} onClick={() => setClosed(true)} aria-label="Hide these updates">
        ×
      </button>
    </div>
  );
}
