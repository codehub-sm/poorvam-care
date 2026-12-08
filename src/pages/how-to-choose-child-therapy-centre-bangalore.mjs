import { html, bookButton, callButton, breadcrumb, centresBlock, ctaBand, faqSection, serviceList } from '../layout.mjs';
import { head, cards, stats, callout, more, signs } from '../ui.mjs';
import { STATS, DIRECTOR, CONTACT, LOCATIONS, ONLINE, HOURS, HOME_VISITS, marketsText } from '../site.mjs';

/*
 * A buyer's guide (2026-12-08): what to check before choosing a therapy
 * centre, written so a parent can use it on any centre, then our own answers
 * to the same questions. Every answer about Poorvam Care is a fact already in
 * site.mjs. Where we do not publish something (fees, therapist names), the
 * page says so.
 */
const PATH = '/how-to-choose-child-therapy-centre-bangalore';
const TRAIL = [['All therapies', '/child-development'], ['Choosing a therapy centre', PATH]];
const langs = ONLINE.languages.join(', ').replace(/, ([^,]*)$/, ' and $1');

const faqs = [
  {
    q: 'How do I choose a therapy centre for my child in Bangalore?',
    a: 'Check seven things: the therapists\' qualifications and registration, an assessment before any therapy, written goals, your place in the sessions, whether the therapies share one plan, honesty about doctors and results, and whether you can keep up the travel every week. Ask each centre the same questions and compare the answers.',
  },
  {
    q: 'How do I check if a therapist is RCI registered?',
    a: 'Ask for their Central Rehabilitation Register (CRR) number and look it up on the Rehabilitation Council of India website. Speech-language pathologists, audiologists, special educators and clinical psychologists must be RCI registered. Occupational therapists hold a degree in occupational therapy (BOT or MOT) and are not registered with the RCI.',
  },
  {
    q: 'What qualifications should a child\'s therapist have?',
    a: 'A speech therapist should hold a BASLP or MASLP degree. An occupational therapist should hold a BOT or MOT. A special educator should hold a B.Ed or M.Ed in special education, or an RCI-recognised diploma. A behaviour therapist should have ABA training and work under supervision. Ask who will see your child, not only who runs the centre.',
  },
  {
    q: 'Is a therapy centre near home better than a famous one far away?',
    a: 'Usually, yes. Therapy works through weekly sessions kept up for months, and a long drive across Bengaluru is the commonest reason families stop. A good centre you can reach twice a week beats an excellent one you reach twice a month. Online sessions can cover part of the week if the best fit is far away.',
  },
  {
    q: 'What are the warning signs of a poor therapy centre?',
    a: 'Be careful with any centre that promises a cure or a date, starts therapy with no assessment, will not let you watch or explain what happened, cannot show written goals, sells a large package before your child has been seen, or tells you not to see a doctor.',
  },
  {
    q: 'Should parents be allowed inside therapy sessions?',
    a: 'You should be involved in every session, even if you are not in the room for all of it. Some children work better with a parent just outside. Either way, the therapist should show you what was done and what to practise at home, because most progress happens between sessions.',
  },
  {
    q: 'How much should child therapy cost in Bangalore?',
    a: `Fees vary across the city with the therapy, the therapist's experience and the session length. Ask every centre for the fee per session, how long a session is, what the assessment costs and what happens to missed sessions, before you start. At Poorvam Care, fees are explained on the first call: ${CONTACT.phoneDisplay}.`,
  },
  {
    q: 'Is online therapy a good option if there is no good centre nearby?',
    a: `Yes, for many needs. Speech therapy, parent training and special education transfer well to video, and the therapist coaches you at home. Hands-on sensory work needs a centre. Poorvam Care offers <a href="${ONLINE.page}">online therapy</a> for families in ${marketsText()}.`,
  },
];

const checks = [
  { icon: 'shield', tone: 'blue', title: 'Qualified, registered therapists', text: 'Ask the degree and the RCI number of the person who will see your child.' },
  { icon: 'search', tone: 'green', title: 'Assessment before therapy', text: 'A centre should understand your child before it sells you sessions.' },
  { icon: 'check', tone: 'sky', title: 'Written goals', text: 'Two or three goals on paper, with a date to review them.' },
  { icon: 'users', tone: 'teal', title: 'Parents in the session', text: 'You are shown what was done and what to practise at home.' },
  { icon: 'blocks', tone: 'aqua', title: 'One plan across therapies', text: 'Speech, OT and behaviour therapists agree the goals together.' },
  { icon: 'heart', tone: 'deep', title: 'Honest about limits', text: 'No promised cures or timelines, and a referral when a doctor is needed.' },
  { icon: 'route', tone: 'blue', title: 'A journey you can keep up', text: 'Close enough for weekly visits, or with online sessions to fill the gap.' },
  { icon: 'calendar', tone: 'green', title: 'Clear fees and records', text: 'Fees explained before you start, and attendance and billing you can check.' },
];

const ours = [
  ['Who are the therapists?', `An RCI-registered team led by ${DIRECTOR.name}, ${DIRECTOR.credentials}, with ${DIRECTOR.years} years in practice.`],
  ['Is there an assessment first?', 'Yes. Therapy starts with an assessment, and you are told plainly whether therapy is needed.'],
  ['Are goals written down?', 'Yes. Goals are written, shared with you and reviewed with you.'],
  ['Are parents involved?', 'Yes. Sessions end with what to practise, and notes and home practice are on your phone.'],
  ['Do the therapies share one plan?', 'Yes. Speech therapy, OT, ABA and special education are under one roof, from one plan.'],
  ['Do you diagnose or promise results?', 'No. We refer to doctors for diagnosis and medication, and promise no cures or timelines.'],
  ['Where, and when?', `Two centres in Electronic City, ${HOURS.display}. Also online, and at home near the centres.`],
  ['What does it cost?', 'Fees are not published. They are explained on the first call, before you commit to anything.'],
];

export default {
  path: PATH,
  title: 'How to Choose a Child Therapy Centre in Bangalore',
  description: 'Eight things to check before you choose a speech, OT or autism therapy centre in Bangalore, the questions to ask, and how Poorvam Care answers each one.',
  current: '/child-development',
  breadcrumb: TRAIL,
  faqs,
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>How to choose a child therapy centre in Bengaluru</h1>
    <p class="answer">Choose a therapy centre on eight things: registered therapists, an assessment before therapy, written goals, parents in the session, one plan across therapies, honesty about limits, a journey you can keep up every week, and clear fees. Ask every centre the same questions.</p>
    <div class="phero__acts">${bookButton('Book an assessment', 'assessment', 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: 'Things to check', value: '8', tone: 'blue' },
      { label: 'Questions to ask', value: '10', tone: 'green' },
      { label: 'Warning signs', value: '6', tone: 'sky' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Eight things to check', 'These apply to any speech therapy, occupational therapy or autism centre, in Bengaluru or anywhere else.')}
    ${cards(checks, { cols: 4 })}
    ${more('Who registers which therapist in India', '<p>The Rehabilitation Council of India (RCI) registers speech-language pathologists, audiologists, special educators and clinical psychologists. Each has a Central Rehabilitation Register (CRR) number that you can look up on the RCI website. Practising these professions without registration is not allowed.</p><p>Occupational therapists are not registered with the RCI. They hold a bachelor\'s or master\'s degree in occupational therapy (BOT or MOT). Behaviour therapists should have formal ABA training and work under a supervisor.</p>')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('Ten questions to ask on the first call', 'Write the answers down. Comparing two or three centres this way makes the choice much easier.')}
    ${signs([
      'Who will see my child, and what is their qualification and RCI number?',
      'Is there an assessment before therapy starts, and will I get the findings?',
      'What will the goals be, and are they written down?',
      'Can I watch the session or join for part of it?',
      'What will I be asked to do at home?',
      'How often will progress be reviewed with me?',
      'If my child needs two therapies, do the therapists plan together?',
      'How long is a session, and what is the fee per session?',
      'What happens when we miss a session?',
      'When would you refer us to a doctor?',
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Warning signs', 'One of these is a reason to ask more questions. Two is a reason to look elsewhere.')}
    ${signs([
      'A promise to cure autism, or a guaranteed date for talking',
      'Therapy that starts with no assessment',
      'You are kept out, and nobody explains what happened',
      'No written goals, or goals that never change',
      'A large package sold before your child has been seen',
      'Advice not to see a doctor',
    ])}
    ${callout('Near home usually beats far and famous', 'Therapy works through sessions kept up every week for months. Before choosing a centre across the city, try the drive at the time you would actually travel. If the best fit is far away, ask whether part of the week can be online.', 'good')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('How Poorvam Care answers these', 'The same questions, answered about us. Where we do not publish something, we say so.')}
    <div class="table-wrap"><table>
      <caption class="muted">Poorvam Care, Electronic City, Bengaluru. Children aged ${STATS.ages}.</caption>
      <thead><tr><th>Question</th><th>Our answer</th></tr></thead>
      <tbody>${ours.map(([q, a]) => `<tr><td>${q}</td><td>${a}</td></tr>`)}</tbody>
    </table></div>
    <p class="mt-2">We are closest for families in ${LOCATIONS.flatMap((l) => l.nearby.slice(0, 3)).join(', ')}. Further away? See <a href="${ONLINE.page}">online therapy</a> in ${langs}, or <a href="${HOME_VISITS.page}">therapy at home</a> near Electronic City. More about <a href="/about">who we are</a>.</p>
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What each therapy is for', 'Not sure which one your child needs? An assessment tells you.')}
    ${serviceList()}
    <p class="mt-2">Choosing for a particular need? See <a href="/autism-therapy-for-children-bangalore">autism therapy</a>, <a href="/adhd-therapy-for-children-bangalore">ADHD therapy</a>, <a href="/speech-therapy-for-speech-delay-bangalore">speech delay</a> and <a href="/early-intervention-for-toddlers-bangalore">early intervention for toddlers</a>.</p>
  </div>
</section>

${centresBlock('Where to find Poorvam Care', 'Two centres in Electronic City, with the same therapists, methods and hours at both.')}
${faqSection(faqs, 'Choosing a therapy centre: questions parents ask')}
${ctaBand('Ask us these questions', 'Book an assessment or call. We answer plainly, and call back within one working day.', 'assessment')}
`,
};
