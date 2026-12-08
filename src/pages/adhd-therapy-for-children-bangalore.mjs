import { html, bookButton, callButton, breadcrumb, centresBlock, areasBlock, ctaBand, faqSection, orgId, urlOf } from '../layout.mjs';
import { head, cards, stats, callout, steps, more, split, signs, weekPlan } from '../ui.mjs';
import { STATS, DIRECTOR, CONTACT, LOCATIONS, ONLINE, marketsText } from '../site.mjs';

/*
 * ADHD (2026-12-08): what therapy does for a child with ADHD, what a doctor
 * does, and which of our therapies carries which part. Treatment facts follow
 * the American Academy of Pediatrics' 2019 ADHD guideline and the CDC. Not
 * clinically reviewed yet, so no `reviewed` date and no byline.
 */
const PATH = '/adhd-therapy-for-children-bangalore';
const TRAIL = [['All therapies', '/child-development'], ['ADHD therapy', PATH]];
const langs = ONLINE.languages.join(', ').replace(/, ([^,]*)$/, ' or $1');

const faqs = [
  {
    q: 'What therapy is best for a child with ADHD?',
    a: 'Behaviour therapy, with parents trained to use it at home, is the therapy with the strongest evidence, and the first step for children under 6. From age 6, doctors usually recommend it together with medication. Occupational therapy and special education help with the attention, handwriting, organisation and learning gaps that often come with ADHD.',
  },
  {
    q: 'Can ADHD be treated without medication?',
    a: 'For children under 6, yes: guidelines recommend parent training in behaviour management first. For children of 6 and over, medication with behaviour therapy usually works better than either alone, but the decision belongs to you and your child\'s doctor. We do not prescribe, and we work with children whether or not they take medication.',
  },
  {
    q: 'Who diagnoses ADHD in a child?',
    a: 'A developmental paediatrician, child psychiatrist or clinical psychologist, using reports from home and school. ADHD is not usually diagnosed before age 4. Our therapists do not diagnose, but they can assess attention, behaviour, motor and learning skills, start therapy on what they see, and tell you when a diagnosis would help.',
  },
  {
    q: 'What are the signs of ADHD in a child?',
    a: 'The signs fall into two groups. Inattention: easily distracted, loses things, does not finish tasks, seems not to listen. Hyperactivity and impulsivity: always moving, cannot stay seated, talks over others, cannot wait a turn. All children do these sometimes. In ADHD they happen in more than one place, last over six months and get in the way of daily life.',
  },
  {
    q: 'How does occupational therapy help with ADHD?',
    a: 'Occupational therapy works on the body side of attention: sitting and posture, movement breaks, sensory needs, handwriting, and routines for getting dressed, packed and out of the door. It does not treat ADHD itself, but it removes many of the daily battles that come with it.',
  },
  {
    q: 'Is ADHD caused by screen time or bad parenting?',
    a: 'No. ADHD runs strongly in families and is linked to how the brain develops. Parenting does not cause it, and neither does sugar. Sleep, routine and limits on screens can make the symptoms easier or harder to live with, which is why parent training is such a large part of therapy.',
  },
  {
    q: 'My child has both autism and ADHD. Can you help?',
    a: 'Yes. The two often occur together. Your child\'s therapists work from one plan, so attention and behaviour goals sit alongside communication and sensory goals. See <a href="/autism-therapy-for-children-bangalore">autism therapy</a>.',
  },
  {
    q: 'Can ADHD therapy be done online?',
    a: `Yes. Parent training is talking-based and works well on video, and so do study-skills sessions for older children. We offer <a href="/online/behavioural-therapy">online behaviour therapy and parent training</a> and <a href="/online/special-education">online special education</a> for families in ${marketsText()}.`,
  },
  {
    q: 'How much does ADHD therapy cost in Bangalore?',
    a: `Fees depend on which therapies your child needs, how many sessions a week, and whether some are online. We explain the full cost on the first call, once we understand your child's needs: ${CONTACT.phoneDisplay}.`,
  },
];

const parts = [
  { icon: 'blocks', tone: 'sky', title: 'Behaviour therapy and parent training', text: 'Clear routines, rewards that work, and calm ways to handle outbursts, taught to you.', href: '/aba-therapy-for-children-bangalore' },
  { icon: 'hand', tone: 'green', title: 'Occupational therapy', text: 'Sitting, movement breaks, sensory needs, handwriting and getting ready on time.', href: '/occupational-therapy-for-children-bangalore' },
  { icon: 'book', tone: 'teal', title: 'Special education', text: 'Study skills, organisation, and catching up in reading, writing and maths.', href: '/special-education-for-children-bangalore' },
  { icon: 'speech', tone: 'blue', title: 'Speech therapy', text: 'For children who also struggle to follow instructions or explain themselves.', href: '/speech-therapy-electronic-city' },
  { icon: 'spark', tone: 'aqua', title: 'Social skills groups', text: 'Turn-taking, waiting and playing by the rules, practised with other children.', href: '/therapeutic-enrichment' },
  { icon: 'heart', tone: 'deep', title: 'Parent counselling', text: 'Time to talk through school, siblings and your own exhaustion.', href: '/parent-counselling' },
];

export default {
  path: PATH,
  photo: 'aba',
  title: 'ADHD Therapy for Children in Bangalore | Poorvam Care',
  description: 'ADHD therapy for children in Electronic City, Bengaluru, and online: behaviour therapy with parent training, occupational therapy and study skills.',
  current: PATH,
  breadcrumb: TRAIL,
  faqs,
  schema: [{
    '@type': ['MedicalTherapy', 'Service'],
    '@id': `${urlOf(PATH)}#service`,
    name: 'ADHD therapy for children in Bengaluru',
    alternateName: ['Behaviour therapy for ADHD', 'Occupational therapy for ADHD', 'Attention deficit hyperactivity disorder therapy'],
    serviceType: 'Behaviour therapy, parent training, occupational therapy and special education for children with ADHD',
    url: urlOf(PATH),
    provider: { '@id': orgId },
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 14 },
    areaServed: [...new Set([...LOCATIONS.flatMap((l) => l.nearby), 'Electronic City', 'Bengaluru'])].map((n) => ({ '@type': 'Place', name: n === 'Bengaluru' ? n : `${n}, Bengaluru` })),
    availableChannel: [
      ...LOCATIONS.map((l) => ({ '@type': 'ServiceChannel', serviceLocation: { '@id': `${urlOf(l.page)}#business` } })),
      { '@type': 'ServiceChannel', name: 'Live video session', serviceUrl: urlOf('/online/behavioural-therapy') },
    ],
  }],
  body: html`
<section class="phero">
  <div class="wrap">
    ${breadcrumb(TRAIL)}
    <h1>ADHD therapy for children in Bengaluru</h1>
    <p class="answer">Therapy does not cure ADHD. It teaches a child, and their parents, how to manage attention, impulses and routines. At Poorvam Care in Electronic City, behaviour therapy with parent training, occupational therapy and special education work from one plan, at a centre or online.</p>
    <div class="phero__acts">${bookButton('Book an assessment', 'assessment', 'btn btn--ink')}${callButton()}</div>
    ${stats([
      { label: 'Ages we work with', value: STATS.ages, tone: 'blue' },
      { label: 'Session length', value: '45–60 min', tone: 'green' },
      { label: 'Where', value: 'Centre or online', tone: 'sky' },
      { label: 'Therapists', value: 'RCI registered', tone: 'teal' },
    ])}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('What helps a child with ADHD', 'What doctors recommend depends on age. Therapy is part of the plan at every age.')}
    <div class="table-wrap"><table>
      <caption class="muted">Source: American Academy of Pediatrics clinical practice guideline for ADHD (2019), and the CDC. Medication is decided by your child's doctor.</caption>
      <thead><tr><th>Age</th><th>What is recommended first</th><th>Our part</th></tr></thead>
      <tbody>
        <tr><td>Under 6</td><td>Parent training in behaviour management, before any medication</td><td>Behaviour therapy with you coached, and occupational therapy</td></tr>
        <tr><td>6 to 11</td><td>Medication together with behaviour therapy, and support at school</td><td>Behaviour therapy, parent training, study skills, ideas to share with the teacher</td></tr>
        <tr><td>12 and over</td><td>Medication, with behaviour and skills training the teenager agrees to</td><td>Organisation and study skills, and time with parents</td></tr>
      </tbody>
    </table></div>
    ${cards(parts, { cols: 3 })}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${split(`${head('Signs of ADHD in children', 'Every child does these sometimes. It is the pattern that matters: most days, at home and at school, for six months or more.')}
      ${signs([
        'Easily distracted, and does not finish what was started',
        'Loses books, bottles and homework again and again',
        'Seems not to listen, even when spoken to directly',
        'Cannot stay seated, fidgets, climbs or runs when it is not safe',
        'Blurts out answers and cannot wait for a turn',
        'Big reactions to small frustrations',
      ])}
      <p class="muted">Signs follow the CDC's description of ADHD.</p>`, `${callout('Diagnosis and medication come from a doctor', 'ADHD is diagnosed by a developmental paediatrician, child psychiatrist or clinical psychologist, and only a doctor can prescribe. We do not diagnose or prescribe. Therapy can start on what we see while you wait for that appointment.', 'info')}
      ${callout('It may not be ADHD', 'Poor sleep, a hearing or vision problem, anxiety, a learning difficulty or autism can all look like inattention. A good assessment checks for these before anyone settles on a label.', 'good')}`)}
  </div>
</section>

<section class="band">
  <div class="wrap">
    ${head('How ADHD therapy works at Poorvam Care', 'Four steps. Much of the change happens at home, so you are part of each one.')}
    ${steps([
      ['Tell us what you have noticed', 'Book online or call. Bring any school reports. We call back within one working day.'],
      ['Assessment', 'Therapists look at attention, behaviour, movement, handwriting and learning.'],
      ['One written plan', 'Two or three goals, which therapies, how many sessions a week, and a review date.'],
      ['Sessions and review', 'Weekly sessions with home practice, and goals reviewed with you.'],
    ])}
    ${weekPlan({
      tone: 'sky',
      session: ['Games that practise waiting, listening and finishing', 'One routine broken into steps your child can follow', 'Time with you on what to try this week'],
      home: ['One clear routine, with a picture chart', 'Praise or a small reward straight after the behaviour you want', 'Notes and home practice on your phone'],
    })}
    ${more('What parent training covers', '<p>Parent training is a short course of sessions where a therapist teaches you a set of techniques and you try them at home between sessions: giving one instruction at a time, catching your child being good, using rewards that work, planning ahead for hard moments, and staying calm and consistent when rules are broken.</p><p>It is the best-studied therapy for young children with ADHD because it changes the child\'s whole day, not just one hour at a centre.</p>')}
    ${more('What helps at school', '<p>Children with ADHD usually do better seated near the teacher and away from the window, with tasks broken into short steps and a chance to move between them. Ask your therapist which of these suit your child, and share them with the class teacher.</p><p>Special education sessions teach older children to plan homework, organise a bag and revise in short blocks.</p>')}
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    ${head('At a centre or online', 'Pick what your family can keep up every week.')}
    ${cards([
      { icon: 'pin', tone: 'blue', title: 'At a centre', text: 'Electronic City Phase 1 or Phase 2, Monday to Saturday, 9 am to 7 pm.', href: '/contact' },
      { icon: 'video', tone: 'sky', title: 'Parent training online', text: `45-minute video sessions in ${langs}, after work or school.`, href: '/online/behavioural-therapy' },
      { icon: 'book', tone: 'teal', title: 'Study skills online', text: 'One-to-one remedial teaching and organisation skills for school-age children.', href: '/online/special-education' },
    ], { cols: 3 })}
    <p class="mt-2">Also worried about communication or play? See <a href="/autism-therapy-for-children-bangalore">autism therapy</a>. Not sure what your child needs? Start with a <a href="/child-development">developmental assessment</a>. The team is led by <a href="/about#${DIRECTOR.id}">${DIRECTOR.name}</a>, ${DIRECTOR.credentials}.</p>
  </div>
</section>

${centresBlock('ADHD therapy at both Electronic City centres', 'Same therapists, same methods, same hours at both. Pick the one closer to home or school.')}
${areasBlock('ADHD therapy across south Bengaluru')}
${faqSection(faqs, 'ADHD therapy: questions parents ask')}
${ctaBand('Worried about attention or behaviour?', 'Book an assessment. You do not need a diagnosis first. We call back within one working day.', 'assessment')}
`,
};
