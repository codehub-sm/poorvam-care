import { html, callButton, whatsappButton } from '../layout.mjs';
import { LEAD_SINKS } from '../site.mjs';

/**
 * Trial: Poorvam's public Theraflow form on our own page, through the code any
 * centre copies from Theraflow (Settings → Forms → Add to website). The booking
 * form on /book stays the main way in. Noindex and linked from nowhere until
 * the owner has tried it. Edit the questions in Theraflow, not here.
 */
const FORM = `${LEAD_SINKS.theraflowSlug}/enquiry-form`;

export default {
  path: '/enquiry-form',
  title: 'Enquiry Form | Poorvam Care',
  description: 'Tell Poorvam Care about your child or yourself: therapy, learning support or hearing care. Our team in Electronic City, Bengaluru will contact you.',
  noindex: true,
  breadcrumb: [['Enquiry form', '/enquiry-form']],
  body: html`
<section class="phero">
  <div class="wrap">
    <h1>Send us an enquiry</h1>
    <p class="lede">Tell us what you need help with. Our team will read it and contact you.</p>
    <div class="phero__acts">${callButton()}${whatsappButton(undefined, 'btn btn--wa')}</div>
  </div>
</section>

<section class="band band--tight">
  <div class="wrap" style="max-width:46rem">
    <script async src="${LEAD_SINKS.theraflowForms}/forms/embed.js" data-form="${FORM}" data-title="Poorvam Care enquiry form"></script>
    <p class="muted"><small>Form not showing? <a href="${LEAD_SINKS.theraflowForms}/forms/${FORM}" target="_blank" rel="noopener">Open it in a new tab</a>.</small></p>
  </div>
</section>
<script>addEventListener('theraflow:sent',function(){try{window.gtag&&gtag('event','generate_lead',{form:'theraflow-embed'})}catch(e){}})</script>
`,
};
