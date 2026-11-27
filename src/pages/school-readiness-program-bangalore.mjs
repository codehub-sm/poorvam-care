import { html, bookButton, callButton, whatsappButton, breadcrumb, byline, centresBlock, areasBlock, ctaBand, faqSection, orgId, locId, urlOf } from '../layout.mjs';
import { head, cards, stats, callout, steps } from '../ui.mjs';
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

const forWho = [
  { icon: 'users', title: 'Autism', text: 'Learning to join a group, share attention and cope with a new routine.', tone: 'sky' },
  { icon: 'spark', title: 'ADHD', text: 'Sitting for an activity, waiting a turn and moving between tasks.', tone: 'green' },
  { icon: 'speech', title: 'Speech or language delay', text: 'Asking for help, following instructions and talking with other children.', tone: 'blue' },
  { icon: 'sprout', title: 'Developmental delay', text: 'Catching up on play, self-care and early learning skills together.', tone: 'teal' },
  { icon: 'hand', title: 'Sensory needs', text: 'Managing noise, touch and busy rooms that make a classroom hard.', tone: 'green' },
  { icon: 'book', title: 'Struggling at preschool', text: 'Already in a class but finding it hard, or asked to wait a year.', tone: 'deep' },
];

const skills = [
  { icon: 'clock', title: 'Classroom routine', text: 'Arriving, circle time, moving between activities and packing up.', tone: 'blue' },
  { icon: 'chat', title: 'Communication', text: 'Asking for help, saying no, answering a teacher and greeting friends.', tone: 'blue' },
  { icon: 'users', title: 'Group and play skills', text: 'Taking turns, sharing, copying and playing alongside other children.', tone: 'sky' },
  { icon: 'hand', title: 'Hand skills', text: 'Holding a crayon, using scissors, opening a lunch box and a water bottle.', tone: 'green' },
  { icon: 'heart', title: 'Self-care', text: 'Eating with others, toilet routines, washing hands and managing a bag.', tone: 'teal' },
  { icon: 'book', title: 'Early learning', text: 'Colours, shapes, letters and numbers, taught in small clear steps.', tone: 'aqua' },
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
    <p class="answer">Poorvam Care's school readiness programme is a ${SR.hoursDisplay} morning for children with special needs who are getting ready for preschool or school. Each day includes ${SR.therapies} one-to-one therapy sessions, group and play activities, snack time and lunch time, at both our Electronic City centres in Bengaluru, ${whenLower}. Only ${SR.seats} seats at each centre.</p>
    <div class="phero__acts">${bookButton('Ask for a seat', SR.id, 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: started ? 'Running since' : 'Starts', value: started ? SR.startsDisplay.replace(/^1 /, '') : SR.startsDisplay, tone: 'blue' },
      { label: 'Daily hours', value: SR.hoursDisplay, tone: 'green' },
      { label: 'One-to-one therapies', value: `${SR.therapies} a day`, tone: 'sky' },
      { label: 'Seats per centre', value: `${SR.seats} only`, tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('A morning at the programme', 'The same shape every day, so your child knows what comes next. That predictability is itself part of getting ready for school.')}
    ${steps([
      [`Arrive at 9:30`, 'Greeting, putting the bag away and circle time with the group, like the start of a school day.'],
      [`${SR.therapies} one-to-one therapy sessions`, 'Spread through the morning with your child\'s own therapists, each working on their written goals.'],
      ['Group and play activities', 'Between sessions, small-group play, music, movement and table activities, with therapists helping children use new skills together.'],
      ['Snack time and lunch time', 'Eating at a table with other children, opening boxes, waiting and tidying up, practised every day.'],
      ['Home at 1:30', 'A short note on the day, and one or two things to keep going at home.'],
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Who the programme is for', 'Children who need therapy and also need practice at being part of a group. A diagnosis is not required.')}
    ${cards(forWho, { cols: 3 })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What your child works on', 'The skills preschool and primary teachers tell us matter most on day one.')}
    ${cards(skills, { cols: 3 })}
    ${callout('Why individual therapy and a group, in one morning', 'Many children learn a skill in a therapy room and then cannot use it in a busy class. Here the same therapists see your child one-to-one and in the group straight after, so a new skill is practised where it is needed.', 'good')}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('How to get a seat', `${SR.seats} seats at each centre, offered after we meet your child.`)}
    ${steps([
      ['Book a consultation', 'Online or by phone. We call back within one working day.'],
      ['Meet your child', 'An assessment at the centre, so we can see whether the programme suits your child now.'],
      ['Goals and a seat', 'Written goals for the therapy sessions and the group, and a seat at the centre you choose.'],
      ['Review together', 'Regular reviews with you, and a plan for joining or returning to school.'],
    ])}
    <div class="phero__acts mt-2">${bookButton('Ask for a seat', SR.id, 'btn btn--ink')}${whatsappButton('Hi Poorvam Care, I would like to know about the school readiness programme for my child.')}</div>
    <p class="mt-2">The programme is led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}, with our speech therapists, occupational therapists, behaviour therapists and special educators. Looking for small groups without the full morning? See <a href="/therapeutic-enrichment">therapeutic enrichment</a>.</p>
    <div class="wrap--narrow">${byline('27 November 2026')}</div>
  </div>
</section>

${centresBlock('School readiness at both Electronic City centres', `The same programme and hours at both, with ${SR.seats} seats at each. Pick the one closer to home.`)}
${areasBlock('School readiness for children across south Bengaluru')}
${faqSection(faqs, 'School readiness: questions parents ask')}
${ctaBand('Seats are limited', `${SR.seats} seats at each centre, ${whenLower}. Book a consultation and we call back within one working day.`, SR.id)}
`,
};
