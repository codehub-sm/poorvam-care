import { html, bookButton, whatsappButton, breadcrumb, faqSection, ctaBand } from '../../layout.mjs';
import { head, cards, stats, callout, steps, weekPlan, more } from '../../ui.mjs';
import { ONLINE, ADULT_SPEECH, DIRECTOR, CONTACT, marketsText } from '../../site.mjs';
import { onlineSchema, marketsSection } from './speech-therapy.mjs';

/*
 * Online speech therapy for teenagers and adults (owner, 2026-12-08). The
 * same US and Canada gate as every online page. Not clinically reviewed yet,
 * so no `reviewed` date and no byline.
 */
const PATH = ADULT_SPEECH.onlinePage;
const TRAIL = [['Online therapy', ONLINE.page], ['Speech therapy for adults', PATH]];
const DESCRIPTION = 'Online speech therapy for adults: stammering, voice problems, and speech and language after a stroke. 45-minute live video sessions in six languages.';
const langs = ONLINE.languages.join(', ').replace(/, ([^,]*)$/, ' or $1');

const faqs = [
  {
    q: 'Does online speech therapy work for adults?',
    a: 'Yes, for most of what adults come for. Stammering and voice therapy are talking-based, so they transfer to video almost unchanged. After a stroke, language and speech practice also works online, usually with a family member beside the person. Research on telepractice finds results comparable to in-person sessions for these goals.',
  },
  {
    q: 'Can I do stammering therapy online?',
    a: 'Yes. Online suits stammering well, because you practise in the places you actually speak: your desk, your phone, your video meetings. Sessions cover techniques for smoother speech and a plan for the situations you avoid.',
  },
  {
    q: 'Can voice therapy be done on a video call?',
    a: 'Yes, once an ENT doctor has looked at your vocal cords and you know the cause. The therapist coaches breathing, posture and voice exercises on the call. A headset or a quiet room matters more than usual, so the therapist hears your voice clearly.',
  },
  {
    q: 'Is online therapy suitable after a stroke?',
    a: 'Often, yes. It saves a tiring journey and lets a family member learn how to help. It works best when someone can sit beside the person to manage the device. Anyone with trouble swallowing needs to be seen in person by their hospital team: we do not assess swallowing online.',
  },
  {
    q: 'Which countries do you offer online speech therapy in?',
    a: `People living in ${marketsText()}. We cannot take clients living in the United States or Canada, because speech-language pathology is licensed where the client lives.`,
  },
  {
    q: 'Which languages are sessions in?',
    a: `${langs}. After a stroke, therapy in the language the person has spoken longest usually works best, and the therapist can work across two languages.`,
  },
  {
    q: 'What do I need for an online session?',
    a: 'A laptop or tablet with a camera, a steady internet connection and a quiet room. A phone works for stammering sessions if that is all you have. Headphones help for voice therapy.',
  },
  {
    q: 'How do I book, and what does it cost?',
    a: `<a href="/book">Book online</a>, call or WhatsApp ${CONTACT.phoneDisplay}. We reply within one working day to find a time in your time zone. Fees depend on how many sessions a week you need and are explained on that first call.`,
  },
];

const helps = [
  { icon: 'route', title: 'Stammering', text: 'Smoother speech, and a plan for calls, meetings, interviews and introductions.' },
  { icon: 'speech', title: 'Voice problems', text: 'A hoarse, weak or strained voice, for teachers, singers and anyone who talks all day.' },
  { icon: 'chat', title: 'Aphasia after a stroke', text: 'Finding words, building sentences, understanding, reading and writing.' },
  { icon: 'shield', title: 'Slurred speech', text: 'Dysarthria after a stroke: breath, loudness, pace and clearer sounds.' },
  { icon: 'child', title: 'Teenagers', text: 'Stammering or unclear speech before college, interviews and presentations.' },
  { icon: 'globe', title: 'In your language', text: `Sessions in ${langs}.` },
].map((h) => ({ ...h, tone: 'blue' }));

export default {
  path: PATH,
  title: 'Online Speech Therapy for Adults | Poorvam Care',
  description: DESCRIPTION,
  current: ONLINE.page,
  local: false,
  breadcrumb: TRAIL,
  faqs,
  schema: [{
    ...onlineSchema({ path: PATH, name: 'Online speech therapy for adults', serviceType: 'Online speech-language therapy for adults: stammering, voice, and speech and language after a stroke', description: DESCRIPTION }),
    alternateName: ['Online stammering therapy for adults', 'Online voice therapy', 'Online aphasia therapy'],
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 15 },
  }],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>Online speech therapy for adults</h1>
    <p class="answer">Live one-to-one video sessions with Poorvam Care's RCI-registered speech-language pathologists, for teenagers and adults who stammer, have a voice problem, or are rebuilding speech and language after a stroke. Sessions run 45 minutes, in ${langs}.</p>
    <div class="phero__acts">${bookButton('Book an online consultation', 'speech', 'btn btn--ink', 'online')}${whatsappButton('Hi Poorvam Care, I would like to know about online speech therapy for an adult.', 'btn btn--line')}</div>
    ${stats([
      { label: 'Session length', value: '45 min', tone: 'blue' },
      { label: 'Languages', value: String(ONLINE.languages.length), tone: 'green' },
      { label: 'Countries', value: String(ONLINE.markets.length), tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What online speech therapy helps adults with', 'These goals are talking-based, so they work on a video call much as they do in a room.')}
    ${cards(helps, { cols: 3 })}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('What works online, and what needs a visit in person', 'We would rather tell you the limits now than have you find them three sessions in.')}
    <div class="table-wrap"><table>
      <caption class="muted">A guide, not a rule. The first consultation tells you which applies to you.</caption>
      <thead><tr><th>Need</th><th>Online</th><th>What to know</th></tr></thead>
      <tbody>
        <tr><td>Stammering</td><td>Works well</td><td>You practise on real calls and meetings</td></tr>
        <tr><td>Voice therapy</td><td>Works well</td><td>After an ENT doctor has examined your vocal cords</td></tr>
        <tr><td>Aphasia after a stroke</td><td>Works well</td><td>Best with a family member beside the person</td></tr>
        <tr><td>Slurred speech after a stroke</td><td>Works for most</td><td>A good microphone helps the therapist hear clearly</td></tr>
        <tr><td>Trouble swallowing</td><td>Not online</td><td>Needs your hospital team, in person</td></tr>
      </tbody>
    </table></div>
    ${callout('A stroke is an emergency', 'A drooping face, a weak arm, or speech that is suddenly slurred or confused means go to a hospital emergency department straight away. Online therapy is for recovery, after the doctors have treated the stroke.', 'warn')}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('How online sessions work', 'Four steps from your first message to regular sessions.')}
    ${steps([
      ['Tell us what you need', 'Book online or WhatsApp. We reply within one working day.'],
      ['First consultation', 'A speech-language pathologist listens, assesses on the call and explains what will help.'],
      ['A written plan', 'Two or three goals, how many sessions a week, and when you will review them.'],
      ['Weekly sessions', '45 minutes on video, with practice set for the days in between.'],
    ])}
    ${weekPlan({
      tone: 'blue',
      session: ['Technique practice with the therapist listening closely', 'Real tasks: a phone call, a presentation, a conversation', 'Agreeing what to practise before the next session'],
      home: ['Ten minutes of practice most days', 'One real situation tried each week', 'Session notes and practice on your phone'],
    })}
    ${more('What you need', '<p>A laptop or tablet with a camera, a steady connection and a quiet room. Headphones help, especially for voice therapy. After a stroke, ask a family member to sit in for the first few sessions to help with the device and learn the practice.</p>')}
  </div>
</section>

${marketsSection('Where we see adults online', 'Pick your country for time zones and how booking works there. We cannot take clients living in the United States or Canada.', 'blue')}

<section class="band band--paper">
  <div class="wrap">
    ${head('Prefer to come in?', 'In Bengaluru, the same therapists see adults at two centres in Electronic City.')}
    ${cards([
      { icon: 'pin', tone: 'blue', title: 'Speech therapy for adults at our centres', text: 'Stammering, voice and stroke recovery in Electronic City Phase 1 and Phase 2.', href: ADULT_SPEECH.page },
      { icon: 'video', tone: 'sky', title: 'How online therapy works', text: 'Devices, time zones, languages and what a first online session involves.', href: ONLINE.page },
      { icon: 'child', tone: 'green', title: 'Looking for a child?', text: 'Online speech therapy for late talking, unclear speech and stammering in children.', href: '/online/speech-therapy' },
    ], { cols: 3 })}
    <p class="mt-2">The team is led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}, with ${DIRECTOR.years} years in practice.</p>
  </div>
</section>

${faqSection(faqs, 'Online speech therapy for adults: questions')}
${ctaBand('Book an online consultation', 'Tell us what you need. We call or WhatsApp within one working day to find a time that suits your time zone.', 'speech')}
`,
};
