import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/Chrome";
import { Chapter, EmailTip, QuestionVideos } from "@/components/sections";
import { TrackedDoc, TrackedSection } from "@/components/Tracked";
import { ButtonLink, DryRunBanner, FunnelSteps, Placeholder } from "@/components/ui";
import Video from "@/components/Video";
import { BOOKING } from "@/config/investor";
import { CONTACT, DATA_ROOM, FOUNDER_FILM, IMAGES, MEDIA, PITCH_DECK_URL, QUESTIONS_BEFORE_CALL, WHY_NOW } from "@/content/investor";
import FounderFilm from "@/components/FounderFilm";
import { RaiseBox, Seats, StakeholderPath } from "@/components/Pitch";
import SectionNav from "@/components/SectionNav";
import NdaUnlock from "@/components/NdaUnlock";
import { NDA_IS_PLACEHOLDER, NDA_PARAGRAPHS, NDA_TITLE } from "@/content/nda";
import { formatCallParts } from "@/lib/format";
import { ghlIsLive } from "@/lib/ghl";
import { currentCall } from "@/lib/appointment";
import { getSession } from "@/lib/session";
import c from "./confirmed.module.css";

export const metadata: Metadata = { title: "Your call is confirmed" };
export const dynamic = "force-dynamic";

/** The page's sections, in order, for the sticky progress bar. */
const PREP_STEPS = [
  { id: "start", label: "Start here" },
  { id: "call", label: "The call" },
  { id: "seat", label: "Your seat" },
  { id: "answers", label: "Short answers" },
  { id: "films", label: "Resources" },
  { id: "before", label: "Before the call", important: true },
];


/**
 * Confirmation page. Booked is not sold: between booking and the call the stakeholder researches us,
 * so this page answers them first. Order: confirm, email tip, Michael's main video, what the call
 * is for, your seat, short answers, data room, films, who will contact you. A sticky bar tracks
 * progress through those sections so nobody stops at the data room thinking the page has ended.
 */
export default async function ConfirmedPage() {
  const s = await getSession();
  if (!s) redirect("/apply");
  if (!s.booking) redirect("/apply");
  const signed = s.step === "nda-signed" || !!s.nda;
  const ndaProps = { title: NDA_TITLE, paragraphs: NDA_PARAGRAPHS, placeholder: NDA_IS_PLACEHOLDER };
  // Live: the current appointment from GHL (after a cancel or a reschedule); dry-run: the cookie's time.
  const call = await currentCall(s);
  if (call.status === "cancelled") redirect("/rebook");
  const when = formatCallParts(call.status === "booked" ? call.start : s.booking.start, s.booking.timezone);

  return (
    <>
      <DryRunBanner live={ghlIsLive()} />
      <SiteHeader minimal />
      <main id="main">
        {/* ---------- Confirmation ---------- */}
        <section className={`glow ${c.head}`} aria-labelledby="conf-title">
          <div className="backdrop" style={{ backgroundImage: `url(${IMAGES.appCollage})` }} aria-hidden="true" />
          <div className={c.headInner}>
            <FunnelSteps current={2} open={signed ? undefined : 1} />
            <p className={c.kicker}>Your call is confirmed</p>
            <div className={c.headGrid}>
              <div>
                <h1 id="conf-title">
                  See you on {when.date.split(",")[0]}, <em>{s.firstName}.</em>
                </h1>
                <dl className={c.when}>
                  <div>
                    <dt>Date</dt>
                    <dd>{when.date}</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>{when.time}</dd>
                  </div>
                  <div>
                    <dt>With</dt>
                    <dd>{BOOKING.hostName}</dd>
                  </div>
                  <div>
                    <dt>Length</dt>
                    <dd>About {BOOKING.durationMinutes} minutes</dd>
                  </div>
                </dl>
                <div className={c.calRow}>
                  <ButtonLink href="/api/calendar" variant="gold">
                    Add to my calendar
                  </ButtonLink>
                  <ButtonLink href="#start" variant="ghost">
                    Prepare for the call
                  </ButtonLink>
                </div>
                <p className={c.rebook}>
                  Need a different time? <a href="/rebook">Choose a new time</a>.
                </p>
              </div>
              <figure className={c.portrait}>
                <Image src={IMAGES.michaelOffice} alt="CEO Michael J. Gegelman" width={831} height={1352} sizes="(max-width: 980px) 40vw, 320px" />
                <figcaption>CEO Michael J. Gegelman, Founder</figcaption>
              </figure>
            </div>
            {signed ? null : (
              <div className={c.lockNotice} role="note">
                <span className={c.lockMark}>One step left</span>
                <div className={c.lockNoticeText}>
                  <p className={c.lockNoticeTitle}>Your data room is still locked.</p>
                  <p>
                    Sign the NDA here, in about a minute, to open the proforma, cap table, prospectus, pitch deck and
                    the rest before your call. Without it, Michael can only cover the basics with you.
                  </p>
                </div>
                <NdaUnlock {...ndaProps} label="Sign the NDA now" />
              </div>
            )}
            <div className={c.tip}>
              <EmailTip sender={CONTACT.emailSender ?? undefined} />
            </div>
            <p className={c.howTo}>
              <strong>How to use this page:</strong> before your call, work down the six steps in the bar at the
              top, at your own pace. Nothing here is held back: the plan, the people and the documents are all on
              this page. Bring anything that is still unclear to Michael.
            </p>
          </div>
        </section>

        <SectionNav
          label="Your preparation, step by step"
          items={signed ? PREP_STEPS : PREP_STEPS.map((x) => (x.important ? { ...x, flag: "Locked" } : x))}
        />

        {/* ---------- Michael's main video ---------- */}
        <Chapter
          label="Start here"
          id="start"
          title="Why now, and what you will find if you look us up."
          intro={
            <>
              <p>{WHY_NOW}</p>
              <p>Michael, in about six minutes. The first minute is his welcome; the rest covers what most people check before a call like this.</p>
            </>
          }
        >
          <TrackedSection label="Main video from Michael">
            <Video
              src={MEDIA.welcomeFromMichael}
              title="Michael before your call"
              placeholderNote="Main video from Michael, about 6 minutes, in chapters. The first minute is his welcome. Then due diligence: who we are, what a search and AI tools say about us, and what we did when something went wrong, plus a dated, outside reason why now."
              trackLabel="Main video from Michael"
            />
          </TrackedSection>
        </Chapter>

        {/* ---------- What the call is for ---------- */}
        <Chapter label="Your first call" id="call" title="What the call is for.">
          <TrackedSection label="What the call is for">
            <p className={c.big}>
              A relaxed conversation to meet the team, answer your questions, and see together whether one of the three
              seats in the Venture Studio fits you.
            </p>
            <div className={c.cols}>
              <div>
                <h3>What to expect</h3>
                <ul className={c.list}>
                  <li>About {BOOKING.durationMinutes} minutes, at an unhurried pace.</li>
                  <li>A short introduction to the team and how we got here.</li>
                  <li>Plenty of time for your questions.</li>
                  <li>A clear picture of the next steps, if you would like to go further.</li>
                </ul>
              </div>
              <div>
                <h3>Come prepared with</h3>
                <ul className={c.list}>
                  <li>Your questions, written down so none get lost.</li>
                  <li>A sense of which seat fits you, and how you would like to take an active part.</li>
                  <li>Anything from the data room you would like to talk through.</li>
                </ul>
              </div>
            </div>
          </TrackedSection>
        </Chapter>

        {/* ---------- Your seat ---------- */}
        <Chapter
          label="Your seat"
          id="seat"
          tone="glow"
          title="Where you are on the path to a seat."
          intro={
            <p>
              You are applying for a seat in the FinTech Transformation Venture Studio: the build and launch of version
              4.0, and the infrastructure for the $124 trillion wealth transfer.
            </p>
          }
        >
          <StakeholderPath current={1} />
          <div className={c.seatGap} />
          <Seats />
          <RaiseBox />
        </Chapter>

        {/* ---------- Short answers ---------- */}
        <Chapter
          label="Short answers"
          id="answers"
          title="Straight answers to the questions people ask."
          intro={<p>Every answer is here in full. Where there is a video, Michael answers it himself. Nothing you ask will be off limits on the call.</p>}
        >
          <QuestionVideos items={QUESTIONS_BEFORE_CALL} tracked />
        </Chapter>

        {/* ---------- Films and resources ---------- */}
        <Chapter label="Watch and read" id="films" title="Films and resources.">
          <div className={c.resGrid}>
            <TrackedSection label="App explainer video" className={c.res} id="app-explainer">
              <Video
                src={MEDIA.appExplainer ?? MEDIA.appTour.src}
                poster={MEDIA.appExplainer ? undefined : MEDIA.appTour.poster}
                title="The app explained"
                trackLabel="App explainer video"
              />
              <h3>The app explained</h3>
              <p className={c.muted}>How version 4.0 helps people organize, inventory and value what they own.</p>
            </TrackedSection>
            <TrackedSection label="Founder film" className={c.res} id="founder-film">
              <FounderFilm {...FOUNDER_FILM} />
              <h3>The founder film</h3>
              <p className={c.muted}>Why Michael built this, in his own words.</p>
            </TrackedSection>
            {MEDIA.testimonials.map((t, i) => (
              <TrackedSection key={t.label} label={`Testimonial: ${t.label}`} className={c.res} id={i === 0 ? "testimonials" : undefined}>
                <Video
                  src={t.src}
                  title={`${t.label} testimonial`}
                  placeholderNote={`${t.label} testimonial video goes here, unedited.`}
                  trackLabel={`Testimonial: ${t.label}`}
                />
                <h3>{t.label}</h3>
                <p className={c.muted}>An advisor who used an earlier version, in their own words.</p>
              </TrackedSection>
            ))}
            {signed ? (
            <>
            <TrackedSection label="Proforma explainer" className={c.res}>
              <Video
                src={MEDIA.proformaExplainer}
                title="The proforma explained"
                placeholderNote="The proforma explainer goes here."
                trackLabel="Proforma explainer"
              />
              <h3>The proforma explained</h3>
              <p className={c.muted}>A walk through the numbers, line by line.</p>
            </TrackedSection>
            <TrackedSection label="Pitch deck" className={c.res}>
              {PITCH_DECK_URL ? (
                <div className={c.deck}>
                  <TrackedDoc label="Open the pitch deck" href={PITCH_DECK_URL} className={c.deckLink} />
                </div>
              ) : (
                <Placeholder video title="One to one pitch deck" note="The deck link goes here." />
              )}
              <h3>The pitch deck</h3>
              <p className={c.muted}>The deck Michael uses in one to one meetings.</p>
            </TrackedSection>
            </>
            ) : (
              <>
                {[
                  { t: "The proforma explained", d: "A walk through the numbers, line by line." },
                  { t: "The pitch deck", d: "The deck Michael uses in one to one meetings." },
                ].map((x) => (
                  <div key={x.t} className={c.res}>
                    <div className={c.lockedTile}>
                      <span className={c.lockMark}>Locked</span>
                      <p>Opens when you sign the NDA</p>
                      <NdaUnlock {...ndaProps} label="Sign the NDA" variant="ink" />
                    </div>
                    <h3>{x.t}</h3>
                    <p className={c.muted}>{x.d}</p>
                  </div>
                ))}
              </>
            )}
          </div>
          <p className={c.note}>Individual experiences vary and are not a guarantee of future results.</p>
        </Chapter>

        {/* ---------- Before the call: data room + who you will hear from (last, marked important) ---------- */}
        <Chapter
          label="Before the call · Important"
          id="before"
          tone="glow"
          title="Open the data room before you talk."
          intro={
            <>
              <p>
                This is the most useful thing you can do before your call. Your call with Michael is about {BOOKING.durationMinutes} minutes,
                and its job is to answer your questions and see whether a seat fits you. If you have already been
                through the proforma, the cap table, the prospectus and the Stakeholder Agreement, that time goes on
                your questions, not on the basics.
              </p>
              <ul className={c.whyList}>
                <li>
                  <strong>Better questions.</strong> You will know what is in the documents, so you can ask about what
                  matters to you.
                </li>
                <li>
                  <strong>Time for your advisors.</strong> If you want your attorney or CPA to look at the agreement,
                  starting now means they can before the call, not after it.
                </li>
                <li>
                  <strong>A call shaped around you.</strong> Michael sees which sections you have opened, so he can skip
                  what you already know and go straight to what you have not covered.
                </li>
              </ul>
            </>
          }
        >
          {signed ? (
            <>
            {s.nda ? (
              <p className={c.signedNote}>
                You signed the NDA as {s.nda.name}. Everything below is yours to review before the call.
              </p>
            ) : null}
            <div className={c.drList}>
              {DATA_ROOM.map((sec) => (
                <TrackedSection key={sec.id} label={`Data room: ${sec.title}`} className={c.drRow} id={sec.id}>
                  <div>
                    <h3>{sec.title}</h3>
                    <p className={c.drNote}>{sec.explainer}</p>
                  </div>
                  <ul className={c.docs}>
                    {sec.docs.map((d) => (
                      <li key={d.id}>
                        <TrackedDoc label={d.title} href={d.url} className={c.docLink} pendingClassName={c.docPending} />
                      </li>
                    ))}
                  </ul>
                </TrackedSection>
              ))}
            </div>
            </>
          ) : (
            <div className={c.locked} id="locked-room">
              <p className={c.lockedLead}>
                Sign the NDA to open the full data room: proforma, cap table, prospectus and more. It takes about a
                minute.
              </p>
              <ul className={c.lockedList}>
                {DATA_ROOM.map((sec) => (
                  <li key={sec.id} id={sec.id}>
                    <span className={c.lockMark} aria-hidden="true">Locked</span>
                    <span>
                      <strong>{sec.title}.</strong> {sec.explainer}
                    </span>
                  </li>
                ))}
              </ul>
              <NdaUnlock {...ndaProps} autoOpenWhenVisible="locked-room" />
            </div>
          )}

          <div className={c.contactBox}>
            <h3 className={c.contactTitle}>Who you will hear from</h3>
            <p>
              {CONTACT.textFromName ? `${CONTACT.textFromName} ` : "Someone from our team "}
              will send you a short personal note before your call
              {CONTACT.textFromNumber ? (
                <>
                  , from <strong>{CONTACT.textFromNumber}</strong>
                </>
              ) : null}
              . Reply any time with a question. You can come back to this page at any time from the same device.
            </p>
          </div>
        </Chapter>
      </main>
      <SiteFooter />
    </>
  );
}
