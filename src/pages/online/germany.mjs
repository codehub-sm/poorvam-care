import { html, breadcrumb, byline, whatsappButton, ctaBand, faqSection } from '../../layout.mjs';
import { head, cards, stats, callout, more, split } from '../../ui.mjs';
import { STATS, ONLINE } from '../../site.mjs';
import {
  SESSION_MINUTES, bookOnline, languageList, disciplineCards, parentViewBand,
  sessionSteps, sessionWeek, setupCards, startSteps, onlineServiceSchema,
} from '../online.mjs';

const PATH = '/online/germany';
const REVIEWED = '2026-11-27';
const TRAIL = [['Online therapy', '/online'], ['Germany', PATH]];

const faqs = [
  {
    q: 'Can I claim this on my Krankenkasse or private insurance?',
    a: 'No. This is a private-pay service and we cannot bill any German insurer. Statutory health insurance pays for speech therapy (Logopädie) and occupational therapy (Ergotherapie) on a doctor\'s prescription, with a therapist licensed in Germany. Private insurers set their own rules, so check with yours before assuming any refund.',
  },
  {
    q: 'Do your therapists work in German?',
    a: `No. We work in ${languageList()}. Most families who come to us from Germany want therapy in English or their home language, often alongside a German-speaking therapist or Kita. If your child needs therapy in German, a local Logopäde is the right choice and we will say so.`,
  },
  {
    q: 'What times are sessions available?',
    a: 'Weekday afternoons from 1 pm to 4 pm and Saturday mornings from 9 am to 1 pm, German time. India does not change its clocks, so when Germany moves to summer time we move our side by an hour and your child keeps the same German slot.',
  },
  {
    q: 'Can we use this alongside a Logopäde, Frühförderung or Kita support?',
    a: 'Yes, and many families do. A child growing up with German at Kita, a home language and often English as well can look delayed when assessed in one language only. We work in the home language and English, share goals with you, and plan around the support your child already has rather than duplicating it.',
  },
  {
    q: 'How does an online session actually work?',
    a: `You need a laptop or tablet with a camera, a reasonably stable connection and a quiet room. Sessions run ${SESSION_MINUTES} minutes over secure video. With younger children a parent stays in the room throughout, because much of the progress comes from what you do between sessions. Every session ends with a home activity plan and a written summary.`,
  },
  {
    q: 'Is online therapy suitable for my child?',
    a: 'It depends on the therapy and on your child. Speech and language therapy and caregiver-led behaviour work translate well to video, with results comparable to in-person sessions. Special education is close to format-neutral. Occupational therapy works well as parent coaching, but not for goals needing hands-on assessment or clinic equipment. Feeding and swallowing difficulties need someone in the room. The consultation call tells you which applies.',
  },
  {
    q: 'Which parts of Germany do you work with?',
    a: 'Families anywhere in Germany, including Berlin, Munich, Frankfurt, Hamburg, Stuttgart and Cologne. The whole country is on one time zone, so the session window is the same wherever you live.',
  },
  {
    q: 'How much does online therapy cost?',
    a: 'Fees depend on the type of therapy and how often your child needs sessions. We explain them on the consultation call, once we understand your child\'s needs, and you have a clear figure for your child\'s plan before you commit to anything.',
  },
];

const compare = [
  ['Payment', 'Private pay. Not billable to German insurers.', 'Covered by statutory insurance on prescription.'],
  ['Language', 'English plus Hindi, Kannada, Tamil, Telugu, Malayalam.', 'Usually German.'],
  ['Starting', 'After the consultation call, at a slot that suits you.', 'Waiting lists can be long.'],
  ['Travel', 'None. Sessions at home.', 'A weekly trip to the practice.'],
  ['Feeding, swallowing, hands-on OT', 'Not suitable online.', 'Better in person.'],
];

export default {
  path: PATH,
  title: 'Online Child Therapy in Germany in English | Poorvam Care',
  description: 'Live online speech therapy, OT and behaviour support for children in Germany, in English, Hindi, Tamil, Telugu, Malayalam or Kannada. Private pay.',
  reviewed: REVIEWED,
  local: false,
  current: '/online',
  breadcrumb: TRAIL,
  faqs,
  schema: [
    onlineServiceSchema({
      path: PATH,
      name: 'Online therapy for children in Germany, in English and Indian languages',
      description: 'Live online speech therapy, occupational therapy, behaviour support and learning support for children in Germany, in English or an Indian language, by RCI-registered therapists based in Bengaluru.',
      countries: ['Germany'],
    }),
  ],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>Online child therapy in Germany, in English and your home language</h1>
    <p class="answer">Poorvam Care's RCI-registered therapists, based in Bengaluru, give live one-to-one speech therapy, occupational therapy, behaviour support and learning support over video to children in Germany. Sessions are ${SESSION_MINUTES} minutes, on weekday afternoons and Saturday mornings German time, in English or an Indian language. It is private pay.</p>
    <div class="phero__acts">${bookOnline()}${whatsappButton('Hi Poorvam Care, I would like to know about online therapy for my child in Germany.')}</div>
    ${stats([
      { label: 'Weekdays, German time', value: '1 pm – 4 pm', tone: 'blue' },
      { label: 'Saturdays, German time', value: '9 am – 1 pm', tone: 'green' },
      { label: 'Languages', value: String(ONLINE.languages.length), tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Can my child have online therapy in Germany?', 'Families across Germany book with us. Here is what you should know first.')}
    ${cards([
      { icon: 'chat', title: 'English or your home language', text: `Therapy in ${languageList()}. Not in German.` },
      { icon: 'check', title: 'A clear cost up front', text: 'Explained on the consultation call, before you commit.' },
      { icon: 'clock', title: 'German time', text: 'Weekday afternoons and Saturday mornings, the same slot all year.' },
      { icon: 'shield', title: 'RCI-registered clinicians', text: `Registered with the Rehabilitation Council of India, with ${STATS.years} years of clinical experience.` },
    ].map((c) => ({ ...c, tone: 'deep' })), { cols: 4 })}
    ${callout('This is a private-pay service', 'It is not billable to statutory health insurance (GKV) or private insurance (PKV). If your child needs therapy in German, or insurance-covered therapy, a local practice is the better choice.', 'info')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${split(`${head('How the time difference works', 'India is 4½ hours ahead of Germany in winter and 3½ hours ahead in summer.')}
      <p>A 1 pm session in Berlin is 5:30 pm in Bengaluru in winter. Your slot stays at the same German time all year: when the clocks change in March and October, we move our side.</p>`,
      stats([
        { label: 'Weekday window, German time', value: '1 pm – 4 pm', tone: 'blue' },
        { label: 'Saturday window, German time', value: '9 am – 1 pm', tone: 'green' },
      ]))}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Online with us or a practice in Germany?', 'An honest comparison. For many children a local practice is the better choice, and the two work well together.')}
    <div class="table-wrap"><table>
      <thead><tr><th scope="col">Question</th><th scope="col">Online with Poorvam Care</th><th scope="col">A practice in Germany</th></tr></thead>
      <tbody>${compare.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`)}</tbody>
    </table></div>
    ${more('Why families in Germany choose online therapy', `<p>Most families who come to us from Germany are raising a child between German at Kita or school, a home language such as Hindi, Tamil, Telugu, Malayalam or Kannada, and often English as well. A therapist who works only in German cannot see how the child is doing in the language they use most at home.</p>
      <p>Others are waiting for a place with a local Logopäde or Ergotherapeut and want to start on their child's goals now, or want an assessment in English they can follow fully.</p>
      <p>If your child needs hands-on therapy or therapy in German, we will tell you on the consultation call and suggest keeping, or finding, a local practice.</p>`)}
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
    ${head('Therapies available online in Germany', 'Each page is honest about what that therapy does well over video, and what needs a room.')}
    ${disciplineCards()}
  </div>
</section>

${parentViewBand()}

<section class="band band--paper">
  <div class="wrap">
    ${head('How to start', 'From booking to a weekly slot, in five steps.')}
    ${startSteps('in German time')}
    <p><a href="/about">Meet the team</a> or <a href="/online">see how online therapy works</a>.</p>
    <div class="wrap--narrow">${byline('27 November 2026')}</div>
  </div>
</section>

${faqSection(faqs, 'Online therapy in Germany: questions')}
${ctaBand('Start with a consultation call', 'Tell us about your child. We call back within one working day and say honestly whether online therapy fits.')}
`,
};
