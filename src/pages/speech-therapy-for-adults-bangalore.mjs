import { html, bookButton, callButton, breadcrumb, centresBlock, areasBlock, ctaBand, faqSection, orgId, urlOf } from '../layout.mjs';
import { head, cards, stats, callout, steps, more, split, signs, weekPlan } from '../ui.mjs';
import { DIRECTOR, CONTACT, LOCATIONS, ADULT_SPEECH, ONLINE, SISTER, marketsText } from '../site.mjs';

/*
 * Speech therapy for teenagers and adults (owner, 2026-12-08): stammering,
 * voice and speech after a stroke, at both centres and online. Occupational
 * therapy, ABA and special education stay children's services, and the page
 * says so. Nothing here has been clinically reviewed yet, so the page carries
 * no `reviewed` date and no byline until the director has read it.
 */
const PATH = ADULT_SPEECH.page;
const TRAIL = [['Speech therapy', '/speech-therapy-electronic-city'], ['Adults', PATH]];
const langs = ONLINE.languages.join(', ').replace(/, ([^,]*)$/, ' or $1');

const faqs = [
  {
    q: 'Do you offer speech therapy for adults?',
    a: `Yes. Poorvam Care's speech-language pathologists see teenagers and adults for stammering, voice problems, and speech and language difficulties after a stroke, at both Electronic City centres and <a href="${ADULT_SPEECH.onlinePage}">online</a>. Speech, voice and stammering therapy is open to every age from 18 months.`,
  },
  {
    q: 'Can stammering be treated in adults?',
    a: 'Yes. Stammering that has lasted into adulthood rarely disappears, but therapy makes a real difference to how easily you speak and how much it holds you back. Adults learn techniques to speak more smoothly and to move through a block with less struggle, and work on the situations they avoid, such as phone calls, meetings and interviews.',
  },
  {
    q: 'When should I see someone about a hoarse voice?',
    a: 'See an ENT doctor if your voice has been hoarse for more than three weeks, especially if you smoke, or sooner if you also have pain, trouble swallowing or a lump in the neck. The doctor looks at the vocal cords first. Voice therapy with a speech-language pathologist follows once the cause is known.',
  },
  {
    q: 'What does voice therapy involve?',
    a: 'Voice therapy teaches you to produce your voice with less strain. Sessions cover breathing and posture, exercises that change how the vocal cords come together, and habits that protect the voice, such as water, rest and how you talk over noise. It suits people who use their voice all day: teachers, singers, call-centre staff and trainers.',
  },
  {
    q: 'Can speech come back after a stroke?',
    a: 'Many people regain a good deal of speech and language after a stroke, and therapy helps at every stage. Improvement is usually fastest in the first few months and can continue for years with practice. How much returns depends on the stroke itself, so no honest therapist can promise a result or a date.',
  },
  {
    q: 'How soon after a stroke should speech therapy start?',
    a: 'As soon as the doctors say the person is medically stable. Therapy often begins in hospital and carries on after discharge. If it is months or years since the stroke, it is still worth an assessment: people continue to make gains with regular practice.',
  },
  {
    q: 'What is the difference between aphasia and dysarthria?',
    a: 'Aphasia is a language problem: finding words, building sentences, understanding, reading or writing become hard, though thinking is intact. Dysarthria is a speech-muscle problem: the words are right but come out slurred, quiet or slow. A stroke can cause either or both, and the therapy for each is different.',
  },
  {
    q: 'Can adult speech therapy be done online?',
    a: `Yes. Stammering and voice therapy work well on a video call, and so does much of the practice after a stroke when a family member can sit in. Online sessions run 45 minutes, in ${langs}, for people living in ${marketsText()}. <a href="${ADULT_SPEECH.onlinePage}">Online speech therapy for adults</a>.`,
  },
  {
    q: 'Do you offer occupational therapy or counselling for adults?',
    a: 'No. For adults we offer speech, voice and stammering therapy only. Our occupational therapy, behaviour therapy and special education are for children up to 14, and we do not offer counselling for adult mental health. Your doctor can refer you to a physiotherapist, an occupational therapist or a psychologist.',
  },
  {
    q: 'How much does speech therapy for adults cost?',
    a: `Fees depend on how many sessions a week you need and whether they are at a centre or online. We explain the full cost on the first call, once we understand what you need: ${CONTACT.phoneDisplay}.`,
  },
];

const helps = [
  { icon: 'route', title: 'Stammering', text: 'Repeating, stretching or getting stuck on words, and avoiding calls, meetings or introductions.', href: '#stammering' },
  { icon: 'speech', title: 'Voice problems', text: 'A voice that is hoarse, weak, strained or tires by the end of the day.', href: '#voice' },
  { icon: 'chat', title: 'Speech after a stroke', text: 'Slurred speech, or trouble finding words, building sentences or understanding.', href: '#stroke' },
  { icon: 'ear', title: 'Speech after hearing loss', text: 'Clearer speech and listening practice, including after a cochlear implant.' },
  { icon: 'child', title: 'Teenagers', text: 'Stammering or unclear speech that has carried on past childhood, before college and interviews.' },
  { icon: 'video', title: 'Online, if you prefer', text: 'The same therapists on a 45-minute video call, from home or the office.', href: ADULT_SPEECH.onlinePage },
].map((h) => ({ ...h, tone: 'blue' }));

export default {
  path: PATH,
  title: 'Speech Therapy for Adults in Bangalore | Poorvam Care',
  description: 'Speech therapy for adults in Electronic City, Bengaluru, and online: stammering, voice problems, and speech and language after a stroke. RCI-registered team.',
  current: '/speech-therapy-electronic-city',
  breadcrumb: TRAIL,
  faqs,
  schema: [{
    '@type': ['MedicalTherapy', 'Service'],
    '@id': `${urlOf(PATH)}#service`,
    name: 'Speech therapy for adults in Bengaluru',
    alternateName: ['Stammering therapy for adults', 'Voice therapy', 'Speech therapy after stroke', 'Aphasia therapy'],
    serviceType: 'Speech-language therapy for adults: stammering, voice, and speech and language after a stroke',
    url: urlOf(PATH),
    provider: { '@id': orgId },
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 15 },
    relevantSpecialty: 'SpeechPathology',
    areaServed: [...new Set([...LOCATIONS.flatMap((l) => l.nearby), 'Electronic City', 'Bengaluru'])].map((n) => ({ '@type': 'Place', name: n === 'Bengaluru' ? n : `${n}, Bengaluru` })),
    availableChannel: [
      ...LOCATIONS.map((l) => ({ '@type': 'ServiceChannel', serviceLocation: { '@id': `${urlOf(l.page)}#business` } })),
      { '@type': 'ServiceChannel', name: 'Live video session', serviceUrl: urlOf(ADULT_SPEECH.onlinePage) },
    ],
  }],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>Speech therapy for adults in Bengaluru</h1>
    <p class="answer">Poorvam Care's RCI-registered speech-language pathologists see teenagers and adults who stammer, have a hoarse or strained voice, or have slurred speech or trouble finding words after a stroke. Therapy runs at two centres in Electronic City and online.</p>
    <div class="phero__acts">${bookButton('Book a speech assessment', 'speech', 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: 'Who we see', value: 'Teens and adults', tone: 'blue' },
      { label: 'Session length', value: '45–60 min', tone: 'green' },
      { label: 'Where', value: 'Centre or online', tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What adult speech therapy helps with', 'Most adults come to us for one of these. The first visit tells you what is going on and what will help.')}
    ${cards(helps, { cols: 3 })}
  </div>
</section>

<section class="band band--paper" id="stammering">
  <div class="wrap">
    ${split(`${head('Stammering in adults', 'Therapy will not make you a different speaker. It makes speaking easier, and stops stammering choosing your words for you.')}
      ${signs([
        'You swap words to dodge the ones you get stuck on',
        'You avoid phone calls, or let others order and introduce you',
        'Interviews, meetings or presentations are holding your career back',
        'You tense, blink or run out of breath pushing a word out',
      ])}`, weekPlan({
        tone: 'blue',
        session: ['Techniques for starting words gently and moving through a block', 'Practice on real tasks: a phone call, an introduction, a presentation', 'Talking openly about stammering, so there is less to hide'],
        home: ['A few minutes of technique practice a day', 'One avoided situation tried each week', 'Notes from each session on your phone'],
      }))}
    ${more('Why adults still stammer', '<p>Stammering starts in early childhood and runs in families. It is linked to how the brain plans speech, not to nerves or to anything you or your parents did. Most young children who start to stammer stop, and for those who do not it usually continues into adult life.</p><p>Stress, tiredness and time pressure make it worse on the day, which is why it can vanish at home and return in a meeting. Our page on <a href="/stammering-therapy-for-children-bangalore">stammering in children</a> covers the early years.</p>')}
  </div>
</section>

<section class="band" id="voice">
  <div class="wrap">
    ${split(`${head('Voice therapy', 'For a voice that is hoarse, weak or strained, or gives out before the working day does.')}
      ${signs([
        'Hoarseness that comes and goes, or has stayed',
        'Your voice tires or fades by the afternoon',
        'It takes effort to be heard over a class or a call',
        'Your throat aches or feels tight after talking',
        'Your voice breaks, or will not reach notes it used to',
      ])}`, callout('See an ENT doctor first', 'A voice that has been hoarse for more than three weeks should be looked at by an ENT doctor before therapy starts, sooner if you smoke or also have pain, trouble swallowing or a lump in the neck. Bring the report to your first session.', 'warn'))}
    ${more('What voice therapy involves', '<p>Voice therapy changes how you produce your voice, so the vocal cords do less work for the same sound. Sessions cover breathing and posture, exercises that reduce strain, and how to be heard without pushing.</p><p>You also get a plan for looking after your voice at work: water, rest breaks, and what to do on days with a lot of talking. Teachers, singers, trainers and call-centre staff are the people we see most often.</p><p class="muted">Three-week guidance: NHS advice on hoarseness and laryngitis.</p>')}
  </div>
</section>

<section class="band band--paper" id="stroke">
  <div class="wrap">
    ${head('Speech and language after a stroke', 'A stroke can affect the words, the muscles that say them, or both. Therapy is different for each.')}
    <div class="table-wrap"><table>
      <caption class="muted">Definitions follow the American Speech-Language-Hearing Association (ASHA). Many people have more than one of these.</caption>
      <thead><tr><th>What you notice</th><th>What it is called</th><th>What therapy works on</th></tr></thead>
      <tbody>
        <tr><td>Cannot find the word, or says the wrong one</td><td>Aphasia</td><td>Word finding, sentences, understanding, reading and writing</td></tr>
        <tr><td>Slurred, quiet or slow speech</td><td>Dysarthria</td><td>Breath, loudness, pace and clearer sounds</td></tr>
        <tr><td>Knows the word but the mouth will not shape it</td><td>Apraxia of speech</td><td>Rebuilding the movements for sounds and words, step by step</td></tr>
      </tbody>
    </table></div>
    ${steps([
      ['Assessment', 'The therapist checks understanding, talking, reading and writing, and talks with the family.'],
      ['A written plan', 'Two or three goals that matter in daily life, such as names, the phone or ordering food.'],
      ['Regular sessions', 'Practice at the right level, with a family member shown how to help.'],
      ['Daily practice', 'Short tasks at home between sessions. This is where most of the progress comes from.'],
      ['Review', 'Goals are checked with you and moved on.'],
    ])}
    ${callout('A stroke is an emergency', 'A face that droops on one side, an arm that cannot be lifted, or speech that is suddenly slurred or confused means go to a hospital emergency department straight away. Therapy comes after the doctors have treated the stroke.', 'warn')}
    ${more('How families can help', '<p>Give the person time, and do not finish their sentences unless they ask. Keep background noise down, use short sentences, and offer choices: "tea or coffee?" is easier than "what would you like?". Writing a key word or pointing to a picture often helps a word come.</p><p>Aphasia affects language, not intelligence. Keep including the person in decisions and conversation.</p>')}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('At a centre or online', 'The same speech-language pathologists do both. Many adults mix the two around work.')}
    ${cards([
      { icon: 'pin', tone: 'blue', title: 'At a centre', text: 'Electronic City Phase 1 or Phase 2, Monday to Saturday, 9 am to 7 pm. Phase 1 has a lift.', href: '/contact' },
      { icon: 'video', tone: 'sky', title: 'Online', text: `45-minute video sessions in ${langs}, from home or the office.`, href: ADULT_SPEECH.onlinePage },
      { icon: 'ear', tone: 'teal', title: 'Hearing checked too', text: `Hearing tests and hearing aids for adults are at ${SISTER.name}, in the same two buildings.`, href: '/hearing-center' },
    ], { cols: 3 })}
    ${callout('What we do not offer adults', 'For adults we offer speech, voice and stammering therapy only. Occupational therapy, behaviour therapy and special education at Poorvam Care are for children, and we do not offer counselling for adult mental health.', 'info')}
    <p class="mt-2">The team is led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}, with ${DIRECTOR.years} years in practice. Looking for a child? See <a href="/speech-therapy-electronic-city">speech therapy for children</a>.</p>
  </div>
</section>

${centresBlock('Adult speech therapy at both Electronic City centres', 'Same speech-language pathologists and hours at both. Pick the one closer to home or work.')}
${areasBlock('Speech therapy for adults across south Bengaluru')}
${faqSection(faqs, 'Speech therapy for adults: questions')}
${ctaBand('Book a speech assessment', 'Tell us what you have noticed. We call back within one working day to plan the first visit.', 'speech')}
`,
};
