import { html, bookButton, callButton, whatsappButton, breadcrumb, byline, centresBlock, areasBlock, ctaBand, faqSection, orgId, locId, urlOf } from '../layout.mjs';
import { head, cards, stats, callout, steps, split, dayStrip, seatMeter, tags } from '../ui.mjs';
import { DIRECTOR, CONTACT, LOCATIONS, SCHOOL_READINESS as SR } from '../site.mjs';

const PATH = SR.page;
const REVIEWED = '2026-11-27';
const TRAIL = [['All therapies', '/child-development'], ['School readiness programme', PATH]];

/** Before the start date the page says "starts"; after it, "running since", so it never goes stale. */
const started = new Date() >= new Date(`${SR.starts}T00:00:00+05:30`);
const when = started ? `Running since ${SR.startsDisplay.replace(/^1 /, '')}` : `Starts ${SR.startsDisplay}`;
const whenLower = started ? `running at both centres since ${SR.startsDisplay.replace(/^1 /, '')}` : `starting ${SR.startsDisplay}`;

const faqs = [
  {
    q: 'What is the school readiness programme?',
    a: `It is a structured morning, ${SR.hoursDisplay}, for children with special needs who are getting ready for preschool or school. Each day includes ${SR.therapies} one-to-one therapy sessions, group and play activities, snack time and lunch time, at both Poorvam Care centres in Electronic City, Bengaluru, ${whenLower}.`,
  },
  {
    q: 'Who is the programme for?',
    a: 'Children with autism, ADHD, speech or language delay, developmental delay or sensory needs who are not yet ready for a classroom, or who are finding preschool or school hard. It suits a child who needs therapy and also needs practice at sitting with a group, following a routine, waiting a turn and eating with other children.',
  },
  {
    q: 'Which therapies are included?',
    a: `${SR.therapies} individual sessions each day, chosen from speech therapy, occupational therapy, behaviour therapy (ABA) and special education to match your child's goals. Between them, children join group and play activities, where therapists help them use the same skills with other children.`,
  },
  {
    q: 'How many children are in the programme?',
    a: `Only ${SR.seats} seats at each centre, so every child is known by the whole team and group activities stay small enough to manage. Seats are offered after we meet your child, in the order families complete that first visit.`,
  },
  {
    q: 'How does my child get a seat?',
    a: 'Book a consultation. We call back within one working day, then meet your child at the centre for an assessment so we can see whether the programme suits them now and set their goals. If it is not the right fit yet, we tell you plainly and suggest what would help instead.',
  },
  {
    q: 'Is this a replacement for school?',
    a: 'No. It is a bridge to school. The aim is for your child to manage a classroom routine, communicate their needs and be more independent, so they can join or return to preschool or school with less support. We review progress with you and plan the move together.',
  },
  {
    q: 'Can my child do the programme online or at home?',
    a: 'No. The group activities, shared meals and classroom routine are the point of the programme, so it runs only at our two Electronic City centres. Individual therapy is still available online and at home for families who need it.',
  },
  {
    q: 'How much does the programme cost?',
    a: `Fees are explained on the first call, once we understand your child's needs. Call or WhatsApp ${CONTACT.phoneDisplay}.`,
  },
];

const forWho = ['Autism', 'ADHD', 'Speech or language delay', 'Developmental delay', 'Sensory needs', 'Struggling at preschool'];

const skills = [
  { icon: 'clock', title: 'Classroom routine', text: 'Circle time, moving between tasks, packing up.', tone: 'blue' },
  { icon: 'chat', title: 'Communication', text: 'Asking for help, answering a teacher.', tone: 'blue' },
  { icon: 'users', title: 'Group play', text: 'Taking turns, sharing, playing alongside others.', tone: 'sky' },
  { icon: 'hand', title: 'Hand skills', text: 'Crayons, scissors, lunch box, water bottle.', tone: 'green' },
  { icon: 'heart', title: 'Self-care', text: 'Eating with others, toilet, washing hands.', tone: 'teal' },
  { icon: 'book', title: 'Early learning', text: 'Colours, shapes, letters, numbers.', tone: 'aqua' },
];

/** A typical morning. Only the start and end times are fixed; the order inside is the usual shape, not a timetable. */
const KINDS = {
  therapy: { label: 'One-to-one therapy', tone: 'blue', text: `${SR.therapies} a day, with your child's own therapists.` },
  group: { label: 'Group and play', tone: 'green', text: 'Small-group play, music and movement.' },
  meal: { label: 'Snack and lunch', tone: 'teal', text: 'Eating at a table with other children.' },
  routine: { label: 'Routine', tone: 'deep', text: 'Arriving, circle time and going home, like school.' },
};
const DAY = [
  { label: 'Circle time', kind: 'routine' },
  { label: 'Therapy 1', kind: 'therapy', size: 1.3 },
  { label: 'Group play', kind: 'group' },
  { label: 'Snack', kind: 'meal', size: 0.7 },
  { label: 'Therapy 2', kind: 'therapy', size: 1.3 },
  { label: 'Group play', kind: 'group' },
  { label: 'Therapy 3', kind: 'therapy', size: 1.3 },
  { label: 'Lunch', kind: 'meal' },
  { label: 'Home', kind: 'routine', size: 0.7 },
];

/** One Event per centre: the programme's first day there, so search and AI answers can place it. */
const events = LOCATIONS.map((l) => ({
  '@type': 'Event',
  '@id': `${urlOf(PATH)}#event-${l.id}`,
  name: `School readiness programme for children with special needs, ${l.name}`,
  description: `A ${SR.hoursDisplay} programme with ${SR.therapies} one-to-one therapy sessions a day, group and play activities, snack and lunch time. ${SR.seats} seats.`,
  startDate: `${SR.starts}T${SR.opens}:00+05:30`,
  endDate: `${SR.starts}T${SR.closes}:00+05:30`,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  maximumAttendeeCapacity: SR.seats,
  location: { '@id': locId(l) },
  organizer: { '@id': orgId },
  url: urlOf(PATH),
}));

export default {
  path: PATH,
  photo: 'enrichment',
  title: 'School Readiness Programme for Special Needs Kids | Bangalore',
  description: `School readiness for special needs children in Electronic City: ${SR.hoursDisplay}, ${SR.therapies} one-to-one therapies a day, group play and lunch. ${when}.`,
  reviewed: REVIEWED,
  current: PATH,
  breadcrumb: TRAIL,
  faqs,
  schema: [{
    '@type': 'Service',
    '@id': `${urlOf(PATH)}#service`,
    name: 'School readiness programme for children with special needs',
    serviceType: 'School readiness programme',
    url: urlOf(PATH),
    provider: { '@id': orgId },
    areaServed: [...new Set([...LOCATIONS.flatMap((l) => l.nearby), 'Electronic City', 'Bengaluru'])].map((n) => ({ '@type': 'Place', name: n === 'Bengaluru' ? n : `${n}, Bengaluru` })),
    availableChannel: LOCATIONS.map((l) => ({ '@type': 'ServiceChannel', serviceLocation: { '@id': locId(l) } })),
  }, ...(started ? [] : events)],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>School readiness programme for children with special needs</h1>
    <p class="answer">A ${SR.hoursDisplay} morning programme for children with special needs getting ready for preschool or school: ${SR.therapies} one-to-one therapy sessions, group play, snack and lunch, every day. At both Poorvam Care centres in Electronic City, Bengaluru, ${whenLower}, with ${SR.seats} seats at each.</p>
    <div class="phero__acts">${bookButton('Ask for a seat', SR.id, 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: started ? 'Running since' : 'Starts', value: started ? 'Jan 2027' : '1 Jan 2027', tone: 'blue' },
      { label: 'Every morning', value: '9:30–1:30', tone: 'green' },
      { label: 'One-to-one therapies', value: `${SR.therapies} a day`, tone: 'sky' },
      { label: 'Seats per centre', value: String(SR.seats), tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('A morning at the programme', 'The same shape every day, so your child always knows what comes next.')}
    ${dayStrip(DAY, KINDS, { start: '9:30 am', end: '1:30 pm' })}
    ${callout('Therapy and the group, in one morning', 'A skill learnt one-to-one is practised in the group straight after, with the same therapists watching.', 'good')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('Who it is for', 'Children who need therapy and practice at being part of a group. No diagnosis needed.')}
    ${tags(forWho, 'sky')}
    ${head('What your child works on', '')}
    ${cards(skills, { cols: 3, compact: true })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${split(`${head('How to get a seat', `Only ${SR.seats} seats at each centre, offered after we meet your child.`)}
      ${steps([
        ['Book a consultation', 'We call back within one working day.'],
        ['Meet your child', 'An assessment at the centre, to check the fit.'],
        ['Goals and a seat', 'Written goals, and a seat at your centre.'],
      ])}
      <div class="phero__acts">${bookButton('Ask for a seat', SR.id, 'btn btn--ink')}${whatsappButton('Hi Poorvam Care, I would like to know about the school readiness programme for my child.')}</div>`,
      seatMeter(LOCATIONS.map((l) => l.name), SR.seats))}
    <p class="mt-2">Led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}, with our speech therapists, occupational therapists, behaviour therapists and special educators. Want small groups without the full morning? See <a href="/therapeutic-enrichment">therapeutic enrichment</a>.</p>
    <div class="wrap--narrow">${byline('27 November 2026')}</div>
  </div>
</section>

${centresBlock('School readiness at both Electronic City centres', `The same programme and hours at both, with ${SR.seats} seats at each. Pick the one closer to home.`)}
${areasBlock('School readiness for children across south Bengaluru')}
${faqSection(faqs, 'School readiness: questions parents ask')}
${ctaBand('Seats are limited', `${SR.seats} seats at each centre, ${whenLower}. Book a consultation and we call back within one working day.`, SR.id)}
`,
};
