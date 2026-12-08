import { html, bookButton, callButton, breadcrumb, centresBlock, areasBlock, ctaBand, faqSection, orgId, urlOf } from '../layout.mjs';
import { head, cards, stats, callout, steps, more, split, signs } from '../ui.mjs';
import { STATS, DIRECTOR, CONTACT, LOCATIONS, ONLINE, EARLY, SCHOOL_READINESS, HOME_VISITS, CHILD_HEARING_NOTE, marketsText } from '../site.mjs';

/*
 * The autism hub (2026-12-08): one page that answers "which therapy does an
 * autistic child need, and where in Bengaluru", and routes to the therapy
 * pages. Clinical facts follow the CDC and AAP. Not clinically reviewed yet,
 * so no `reviewed` date and no byline until the director has read it.
 */
const PATH = '/autism-therapy-for-children-bangalore';
const TRAIL = [['All therapies', '/child-development'], ['Autism therapy', PATH]];
const langs = ONLINE.languages.join(', ').replace(/, ([^,]*)$/, ' or $1');

const faqs = [
  {
    q: 'Which therapy is best for a child with autism?',
    a: 'There is no single best therapy, because autistic children differ. Most need a mix: speech therapy for communication, occupational therapy for sensory and daily-living skills, and behaviour therapy (ABA) for learning new skills and routines. An assessment shows which your child needs first, and how many sessions a week.',
  },
  {
    q: 'What are the early signs of autism?',
    a: 'Common early signs are little eye contact, not responding to their name by 9 months, not pointing to show you things by 18 months, few or no words, losing words they had, lining up toys, strong upset at small changes, and unusual reactions to sounds or textures. One sign alone means little. Several together are worth an assessment.',
  },
  {
    q: 'At what age can autism therapy start?',
    a: `From ${EARLY.from} at Poorvam Care. You do not have to wait for a diagnosis: therapy can begin on the signs you are seeing, and starting in the toddler years makes the most of the time when the brain learns language and play fastest.`,
  },
  {
    q: 'Do you diagnose autism?',
    a: 'No. A formal autism diagnosis in India comes from a developmental paediatrician, child psychiatrist or clinical psychologist. Our therapists assess your child\'s communication, play, sensory and daily-living skills, tell you what they see, and refer you for a diagnosis when it would help. Therapy can start while you wait for that appointment.',
  },
  {
    q: 'Can autism be cured with therapy?',
    a: 'No, and it does not need curing. Autism is a lifelong difference in how a child communicates and experiences the world, not a disease. Therapy builds skills: asking for things, understanding others, coping with sounds and changes, playing, learning and looking after themselves. Many children make large gains, and no honest centre will promise a result.',
  },
  {
    q: 'How many hours of therapy does an autistic child need?',
    a: 'It depends on your child\'s age and needs. Some children do well on two or three sessions a week with daily practice at home. Others need a fuller programme with several therapies. We recommend a starting plan after the assessment, write down the goals, and review them with you regularly.',
  },
  {
    q: 'My child is not talking. Will they learn to speak?',
    a: 'Many autistic children who are not talking at 2 or 3 go on to speak, and nobody can say in advance which ones will. Speech therapy builds communication in every form: gestures, pictures, a communication device and spoken words. Using pictures or a device does not stop speech. Research shows it often helps words come.',
  },
  {
    q: 'Is online therapy effective for autism?',
    a: `For many goals, yes. Online sessions work through you: the therapist coaches you live while you play with your child, so the skills are learned at home, where they are needed. We offer online <a href="/online/speech-therapy">speech therapy</a> and <a href="/online/behavioural-therapy">behaviour therapy and parent training</a> for families in ${marketsText()}. Hands-on sensory work needs a centre.`,
  },
  {
    q: 'Where is your autism therapy centre in Bangalore?',
    a: `We have two centres in Electronic City, Bengaluru: <a href="${LOCATIONS[0].page}">Phase 1</a> on Hulimangla Road and <a href="${LOCATIONS[1].page}">Phase 2</a> in Ananth Nagar, both open Monday to Saturday, 9 am to 7 pm. Families also come from Begur, Hosa Road, Bommanahalli, HSR Layout, Chandapura and Attibele.`,
  },
  {
    q: 'How much does autism therapy cost in Bangalore?',
    a: `Fees depend on which therapies your child needs, how many sessions a week, and whether some are online. We explain the full cost on the first call, once we understand your child's needs: ${CONTACT.phoneDisplay}.`,
  },
];

const therapies = [
  { icon: 'speech', tone: 'blue', title: 'Speech therapy', text: 'Asking, understanding, first words, conversation, and pictures or a device when speech is hard.', href: '/speech-therapy-for-autism-bangalore' },
  { icon: 'hand', tone: 'green', title: 'Occupational therapy', text: 'Sensory overload, movement, hand skills, and dressing, eating and toileting.', href: '/occupational-therapy-for-children-bangalore' },
  { icon: 'blocks', tone: 'sky', title: 'Behaviour therapy (ABA)', text: 'New skills taught in small steps through play, and fewer meltdowns.', href: '/aba-therapy-for-children-bangalore' },
  { icon: 'book', tone: 'teal', title: 'Special education', text: 'Reading, writing and number skills taught the way your child learns.', href: '/special-education-for-children-bangalore' },
  { icon: 'spark', tone: 'aqua', title: 'Social skills groups', text: 'Small therapist-led groups for turn-taking, play and friendship.', href: '/therapeutic-enrichment' },
  { icon: 'heart', tone: 'deep', title: 'Parent counselling', text: 'Guidance after a diagnosis, and a plan you can use at home.', href: '/parent-counselling' },
];

const ways = [
  { icon: 'pin', tone: 'blue', title: 'At a centre', text: 'Electronic City Phase 1 or Phase 2, with every therapy in one building.', href: '/contact' },
  { icon: 'video', tone: 'sky', title: 'Online', text: `Live sessions that coach you at home, in ${langs}.`, href: ONLINE.page },
  { icon: 'home', tone: 'green', title: 'At home', text: 'Speech therapy, OT and ABA at your home, if you live near Electronic City.', href: HOME_VISITS.page },
  { icon: 'calendar', tone: 'teal', title: 'School readiness mornings', text: `${SCHOOL_READINESS.hoursDisplay} with ${SCHOOL_READINESS.therapies} one-to-one therapies and group play.`, href: SCHOOL_READINESS.page },
];

export default {
  path: PATH,
  photo: 'autism',
  title: 'Autism Therapy for Children in Bangalore | Poorvam Care',
  description: `Autism therapy for children aged ${STATS.ages} in Electronic City, Bengaluru, and online: speech therapy, OT, ABA and special education from one plan.`,
  current: PATH,
  breadcrumb: TRAIL,
  faqs,
  schema: [{
    '@type': ['MedicalTherapy', 'Service'],
    '@id': `${urlOf(PATH)}#service`,
    name: 'Autism therapy for children in Bengaluru',
    alternateName: ['Autism therapy centre in Bangalore', 'Therapy for autism spectrum disorder (ASD)'],
    serviceType: 'Speech therapy, occupational therapy, ABA and special education for autistic children',
    url: urlOf(PATH),
    provider: { '@id': orgId },
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 1.5, suggestedMaxAge: 14 },
    areaServed: [...new Set([...LOCATIONS.flatMap((l) => l.nearby), 'Electronic City', 'Bengaluru'])].map((n) => ({ '@type': 'Place', name: n === 'Bengaluru' ? n : `${n}, Bengaluru` })),
    availableChannel: [
      ...LOCATIONS.map((l) => ({ '@type': 'ServiceChannel', serviceLocation: { '@id': `${urlOf(l.page)}#business` } })),
      { '@type': 'ServiceChannel', name: 'Live video session', serviceUrl: urlOf(ONLINE.page) },
    ],
  }],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>Autism therapy for children in Bengaluru</h1>
    <p class="answer">Autistic children usually need more than one therapy. At Poorvam Care in Electronic City, speech therapy, occupational therapy, ABA and special education work from one written plan, for children aged ${STATS.ages}. It starts with an assessment, with or without a diagnosis, at a centre or online.</p>
    <div class="phero__acts">${bookButton('Book an assessment', 'assessment', 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: 'Ages we work with', value: STATS.ages, tone: 'blue' },
      { label: 'Therapies, one plan', value: '4', tone: 'green' },
      { label: 'Where', value: 'Centre, home or online', tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('Which therapy does an autistic child need?', 'Each therapy does a different job. Most children start with one or two, and the assessment says which.')}
    ${cards(therapies, { cols: 3 })}
    <div class="table-wrap mt-2"><table>
      <caption class="muted">A starting guide. Your child's plan is set after the assessment.</caption>
      <thead><tr><th>What you see at home</th><th>Therapy that usually leads</th></tr></thead>
      <tbody>
        <tr><td>Not talking, or pulls your hand instead of asking</td><td>Speech therapy</td></tr>
        <tr><td>Covers ears, avoids textures, cannot sit still</td><td>Occupational therapy</td></tr>
        <tr><td>Long meltdowns, cannot follow routines, not toilet trained</td><td>Behaviour therapy (ABA)</td></tr>
        <tr><td>Struggling to keep up with reading or writing at school</td><td>Special education</td></tr>
        <tr><td>Plays alone, finds other children hard</td><td>Social skills groups, with speech therapy</td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${split(`${head('Early signs of autism', 'Several of these together are worth an assessment. One alone usually is not.')}
      ${signs([
        'Little eye contact, or rarely smiles back',
        'Does not respond to their name by 9 months',
        'Does not point to show you things by 18 months',
        'Few or no words, or words that were lost',
        'Lines up toys, or repeats one action for a long time',
        'Very upset by small changes in routine',
        'Strong reactions to sounds, textures, lights or tastes',
      ])}
      <p class="muted">Signs follow the CDC's "Learn the Signs. Act Early." guidance.</p>`, `${callout('See a doctor soon if skills are lost', 'A child who stops using words, stops babbling, or loses other skills at any age should be seen by a paediatrician or developmental paediatrician without waiting.', 'warn')}
      ${callout('For a diagnosis, see a developmental paediatrician', `We assess and plan therapy. A formal diagnosis comes from a developmental paediatrician, child psychiatrist or clinical psychologist. If hearing could be part of the picture, a hearing test comes first. ${CHILD_HEARING_NOTE}`, 'info')}`)}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('How autism therapy works at Poorvam Care', 'Five steps. You are in the room, and in the plan, at every one.')}
    ${steps([
      ['Tell us what you have noticed', 'Book online or call. We call back within one working day.'],
      ['Assessment', 'Therapists play with your child and look at communication, play, sensory needs and daily skills.'],
      ['One written plan', 'Two or three goals per therapy, sessions per week, and a review date.'],
      ['Weekly sessions', 'Play-based, 45 to 60 minutes, ending with what to practise at home.'],
      ['Review', 'Progress is checked against the goals with you, and the goals move on.'],
    ])}
    ${more('Why one plan matters', '<p>A child who sees a speech therapist in one place and an occupational therapist in another often gets two sets of goals that do not match. Here, the therapists working with your child share one record and agree the goals together, so the word practised in speech therapy is the same word used in ABA and at home.</p><p>You see the goals, session notes and home practice on your phone, and can message your child\'s therapist between sessions.</p>')}
    ${more('What therapy does and does not do', '<p>Autism is a lifelong difference, not an illness, and therapy does not aim to cure it or to make a child look less autistic. It builds the skills that make daily life easier: communicating, coping with sounds and changes, playing, learning and independence. Progress differs from child to child, and we do not promise results or timelines.</p>')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('At a centre, online or at home', 'Pick what your family can keep up every week. Many families mix two.')}
    ${cards(ways, { cols: 4 })}
    <p class="mt-2">Toddler under 3? See <a href="${EARLY.page}">early intervention</a>. Eats very few foods? See <a href="/feeding-therapy-for-children-bangalore">feeding therapy</a>. Attention and impulse control the main worry? See <a href="/adhd-therapy-for-children-bangalore">ADHD therapy</a>. The team is led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}.</p>
  </div>
</section>

${centresBlock('Autism therapy at both Electronic City centres', 'Same therapists, same methods, same hours at both. Pick the one closer to home or school.')}
${areasBlock('Autism therapy across south Bengaluru')}
${faqSection(faqs, 'Autism therapy: questions parents ask')}
${ctaBand('Worried it might be autism?', 'Book an assessment. You do not need a diagnosis first. We call back within one working day.', 'assessment')}
`,
};
