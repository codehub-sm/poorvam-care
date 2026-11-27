import { html, breadcrumb, byline, whatsappButton, ctaBand, faqSection } from '../../layout.mjs';
import { head, cards, stats, callout, more, split } from '../../ui.mjs';
import { STATS, ONLINE } from '../../site.mjs';
import {
  SESSION_MINUTES, bookOnline, languageList, disciplineCards, parentViewBand,
  sessionSteps, sessionWeek, setupCards, startSteps, onlineServiceSchema,
} from '../online.mjs';

const PATH = '/online/singapore';
const REVIEWED = '2026-11-27';
const TRAIL = [['Online therapy', '/online'], ['Singapore', PATH]];

const faqs = [
  {
    q: 'Can I claim this on MediSave or my Singapore insurance?',
    a: 'No. This is a private-pay service. We cannot bill MediSave, MediShield Life or any Singapore insurer, and we would rather say so plainly than have you find out after starting therapy.',
  },
  {
    q: 'What times are sessions available?',
    a: 'Between 3 pm and 8 pm, Singapore time, which is 12:30 pm to 5:30 pm in India. Neither country changes its clocks, so once your child has a weekly slot it stays the same all year, after school and before dinner.',
  },
  {
    q: 'What languages do your therapists work in?',
    a: `${languageList()}. Many children in Singapore grow up between English and a home language such as Tamil, Hindi, Telugu or Malayalam. A bilingual child assessed only in English can look delayed when they are developing typically across two languages, so we assess and work in both.`,
  },
  {
    q: 'Can we use this alongside EIPIC or a local therapist?',
    a: 'Yes. Some families use online sessions while they wait for a local place, and others alongside an early intervention programme or school support in Singapore, often to work in the home language. Tell us what your child already has and we plan around it rather than duplicating it.',
  },
  {
    q: 'How does an online session actually work?',
    a: `You need a laptop or tablet with a camera, a reasonably stable connection and a quiet room. Sessions run ${SESSION_MINUTES} minutes over secure video. With younger children a parent stays in the room throughout, because much of the progress comes from what you do between sessions. Every session ends with a home activity plan and a written summary.`,
  },
  {
    q: 'Is online therapy suitable for my child?',
    a: 'It depends on the therapy and on your child. Speech and language therapy and caregiver-led behaviour work translate well to video, with results comparable to in-person sessions. Special education is close to format-neutral. Occupational therapy works well as parent coaching, but not for goals needing hands-on assessment or clinic equipment. Feeding and swallowing difficulties need someone in the room. The consultation call tells you which applies, including when you should see someone locally.',
  },
  {
    q: 'How much does online therapy cost?',
    a: 'Fees depend on the type of therapy and how often your child needs sessions. We explain them on the consultation call, once we understand your child\'s needs, and you have a clear figure for your child\'s plan before you commit to anything.',
  },
];

const compare = [
  ['Payment', 'Private pay. Not claimable on MediSave or insurance.', 'Subsidised programmes exist, often with a wait.'],
  ['Knowing the cost', 'A clear figure on the consultation call, before you commit.', 'Varies by clinic.'],
  ['Languages', 'English plus Hindi, Tamil, Telugu, Malayalam, Kannada.', 'Mostly English, varies by clinic.'],
  ['Travel', 'None. Sessions at home after school.', 'A trip across the island each week.'],
  ['Feeding, swallowing, hands-on OT', 'Not suitable online.', 'Better in person.'],
];

export default {
  path: PATH,
  title: 'Online Child Therapy in Singapore | Speech & OT | Poorvam Care',
  description: 'Live online speech therapy, OT and behaviour support for children in Singapore, 3 pm to 8 pm Singapore time, in English, Tamil, Hindi or Telugu.',
  reviewed: REVIEWED,
  local: false,
  current: '/online',
  breadcrumb: TRAIL,
  faqs,
  schema: [
    onlineServiceSchema({
      path: PATH,
      name: 'Online therapy for children in Singapore',
      description: 'Live online speech therapy, occupational therapy, behaviour support and learning support for children in Singapore, by RCI-registered therapists based in Bengaluru.',
      countries: ['Singapore'],
    }),
  ],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>Online child therapy in Singapore</h1>
    <p class="answer">Poorvam Care's RCI-registered therapists, based in Bengaluru, give live one-to-one speech therapy, occupational therapy, behaviour support and learning support over video to children in Singapore. Sessions are ${SESSION_MINUTES} minutes, 3 pm to 8 pm Singapore time, in English or your home language. It is private pay.</p>
    <div class="phero__acts">${bookOnline()}${whatsappButton('Hi Poorvam Care, I would like to know about online therapy for my child in Singapore.')}</div>
    ${stats([
      { label: 'Session times, Singapore time', value: '3 pm – 8 pm', tone: 'blue' },
      { label: 'India is behind by', value: '2½ hours', tone: 'green' },
      { label: 'Languages', value: String(ONLINE.languages.length), tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Can my child have online therapy in Singapore?', 'Families across Singapore book with us. Here is what you should know first.')}
    ${cards([
      { icon: 'chat', title: 'Your family\'s language', text: `Therapy in ${languageList(['English', 'Tamil', 'Hindi', 'Telugu', 'Malayalam', 'Kannada'])}.` },
      { icon: 'check', title: 'A clear cost up front', text: 'Explained on the consultation call, before you commit.' },
      { icon: 'clock', title: 'Singapore time', text: 'Sessions 3 pm to 8 pm, after school and before dinner.' },
      { icon: 'shield', title: 'RCI-registered clinicians', text: `Registered with the Rehabilitation Council of India, with ${STATS.years} years of clinical experience.` },
    ].map((c) => ({ ...c, tone: 'sky' })), { cols: 4 })}
    ${callout('This is a private-pay service', 'It cannot be claimed on MediSave, MediShield Life or Singapore health insurance.', 'info')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${split(`${head('A time zone that works after school', 'Singapore is 2½ hours ahead of India, so your after-school hours are our working afternoon.')}
      <p>A 3 pm session in Singapore is 12:30 pm in Bengaluru; an 8 pm finish is 5:30 pm. Neither country has daylight saving, so the same weekly slot holds all year.</p>`,
      stats([
        { label: 'Your session window, Singapore time', value: '3 pm – 8 pm', tone: 'blue' },
        { label: 'Same window, India time', value: '12:30 – 5:30 pm', tone: 'green' },
      ]))}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Online with us or a clinic in Singapore?', 'An honest comparison. For some children an in-person clinic is the better choice.')}
    <div class="table-wrap"><table>
      <thead><tr><th scope="col">Question</th><th scope="col">Online with Poorvam Care</th><th scope="col">A clinic in Singapore</th></tr></thead>
      <tbody>${compare.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`)}</tbody>
    </table></div>
    ${more('Why Singapore families choose online therapy', `<p>Private therapy for children in Singapore is costly, and subsidised places can involve a wait. Families tell us they want to start working on their child's goals now, not after months on a list.</p>
      <p>Language is the other reason. Many Indian families in Singapore speak Tamil, Hindi, Telugu or Malayalam at home while their child learns in English at school. Assessing a bilingual child accurately needs a clinician who understands both languages, or the home language gets mistaken for a delay.</p>
      <p>If your child needs hands-on therapy, or would do better with a therapist in the room, we will tell you on the consultation call and suggest looking locally.</p>`)}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('What an online session looks like', `${SESSION_MINUTES} minutes over secure video, with you beside your child. Then a plan for the week.`)}
    ${sessionSteps()}
    ${sessionWeek()}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What you need at home', 'No special equipment. Four things make a session work.')}
    ${setupCards()}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('Therapies available online in Singapore', 'Each page is honest about what that therapy does well over video, and what needs a room.')}
    ${disciplineCards()}
  </div>
</section>

${parentViewBand()}

<section class="band band--paper">
  <div class="wrap">
    ${head('How to start', 'From booking to a weekly slot, in five steps.')}
    ${startSteps('in Singapore time')}
    <p><a href="/about">Meet the team</a> or <a href="/online">see how online therapy works</a>.</p>
    <div class="wrap--narrow">${byline('27 November 2026')}</div>
  </div>
</section>

${faqSection(faqs, 'Online therapy in Singapore: questions')}
${ctaBand('Start with a consultation call', 'Tell us about your child. We call back within one working day and say honestly whether online therapy fits.')}
`,
};
