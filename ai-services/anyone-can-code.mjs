import { book, checks, cta, eyebrow, faq, head, tick } from './partials.mjs';

const demo = `
<section class="wrap section" id="demo">
  ${head('Try it', 'Pick a person. <em class="serif">Watch them build.</em>')}
  <p class="lead center">Then switch the guardrails off to see what the same prompt does without a system.</p>
  <div class="studio" id="studio">
    <div class="studio-side">
      <div class="who" role="group" aria-label="Who is asking">
        <button data-who="support" aria-pressed="true">Support lead</button>
        <button data-who="ceo" aria-pressed="false">CEO</button>
        <button data-who="janitor" aria-pressed="false">Janitor</button>
      </div>
      <div class="prompt"><span id="prompt"></span></div>
      <label class="switch"><input type="checkbox" id="rails" checked /><i></i><span>Guardrails</span></label>
      <ul class="audit" id="audit" aria-live="polite"></ul>
    </div>
    <div class="studio-main">
      <div class="studio-tabs"><button id="tab-mock" aria-pressed="true">Mock</button><button id="tab-code" aria-pressed="false">Code</button><span id="share">mocks.yourcompany.com/orders</span></div>
      <div class="app" id="app" data-who="support">
        <div class="app-head"><h3>Orders</h3><button class="a-btn" type="button" data-new="janitor">Report damage</button></div>
        <div class="app-stats" data-new="ceo"><div><span>Revenue today</span><b>$18,240</b></div><div><span>Late orders</span><b>2</b></div></div>
        <div class="app-form" data-new="janitor"><b>Report damage</b><span class="field">Shelf B4 is cracked</span><span class="field">Photo added</span><button class="a-btn" type="button">Send to warehouse</button></div>
        <table><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th></th></tr></thead><tbody id="orders"></tbody></table>
      </div>
      <pre id="code" hidden tabindex="0"></pre>
    </div>
  </div>
</section>`;

const step = (n, when, price, title, text, get, stop) => `
<li><b class="step-n">${n}</b><div class="step-top"><span class="pill">${when}</span><span class="step-price">${price}</span></div>
<h3>${title}</h3><p>${text}</p><p class="get"><b>You get:</b> ${get}</p>${stop ? `<p class="stop">${stop}</p>` : ''}</li>`;

const body = `
<section class="hero hero-page">
  <div class="glow" aria-hidden="true"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Services</a> / <span>Anyone can code</span></nav>
    <div class="hero-split">
      <h1>From janitor to CEO, <em class="serif grad">anyone can code</em></h1>
      <div class="hero-aside">
        ${checks(['Live in 1 month', 'Free audit', 'Training included'])}
        <p>Your team describes an idea and gets front-end code that follows your standards. They share it as a working mock. Your engineers connect it and ship it.</p>
        <div class="btns">${cta('Book a free audit')}<a class="btn btn-white" href="#demo">Try the demo</a></div>
      </div>
    </div>
  </div>
  <div class="wrap ps">
    <div class="ps-problem">
      <span class="pill pill-white">Today</span>
      <h2>One idea waits<br />on four people</h2>
      <p>It moves from ticket to brief to design to front end to back end. Every handoff needs a meeting.</p>
      <ol class="queue" aria-label="Handoffs"><li>Idea</li><li>Product manager</li><li>Designer</li><li>Front-end engineer</li><li>Back-end engineer</li></ol>
    </div>
    <div class="ps-solution">
      <span class="pill pill-lime">With the system</span>
      <h2>One person builds it.<br />One engineer connects it.</h2>
      <p>The idea can come from research, a customer or a hunch. The person who has it makes the first version.</p>
      <div class="direct"><div><b>Anyone</b><span>Describes the idea, gets a working front end</span></div><div><b>Back-end engineer</b><span>Plugs in your services and adds what’s missing</span></div></div>
    </div>
  </div>
</section>

${demo}

<section class="wrap section glow-r">
  ${head('Sound familiar?', 'Your AI tools don’t know <em class="serif">what good looks like</em>')}
  <div class="drift">
    <div><h3>It <em class="serif">looks</em> different<br />every time.</h3><span class="d-row"><span class="d-btn d1">Save</span><span class="d-btn d2">Submit!</span><span class="d-btn d4">Save</span></span><p>Everyone prompts in their own way, so every screen gets new colors, new spacing and a new button.</p></div>
    <div><h3>It <em class="serif">behaves</em> differently<br />too.</h3><span class="d-row"><span class="d-btn d5">Saved as you type</span><span class="d-btn d5">Click to save</span></span><p>One form saves as you type. The next one needs a click. Your customers notice.</p></div>
    <div><h3>AI wrote it.<br />Engineering <em class="serif">rebuilds it.</em></h3><span class="d-row"><span class="d-btn d3">&lt;SaveBtn2 /&gt;</span><span class="d-btn d3">.btn-final-new</span></span><p>The code comes back in a different format each time, so the time you saved is gone.</p></div>
    <div><h3>Nobody wrote down<br /><em class="serif">the standard.</em></h3><span class="d-row"><span class="d-btn d5">Good</span><span class="d-btn d5">Bad</span><span class="d-btn d5">Has to stick</span></span><p>The tool can’t tell your standard from a one-off. We turn yours into rules every prompt follows.</p></div>
  </div>
</section>

<section class="wrap section gain glow-l">
  <div>${eyebrow('What you win')}<h2 class="h2">More ideas shipped, with <em class="serif">the team you have</em></h2></div>
  <div>
    <p class="gain-lead">Fewer people to wait for and fewer meetings to explain it. Your customers get what they asked for sooner.</p>
    <dl class="stats">
      <div><dt>1</dt><dd><b>Handoff</b>Straight to the back-end engineer.</dd></div>
      <div><dt>1</dt><dd><b>Month</b>Audit, code base, instructions and training.</dd></div>
      <div><dt>0</dt><dd><b>New styles</b>Every prompt uses your own components.</dd></div>
      <div class="acc"><dt>10×</dt><dd><b>Up to 10 times faster</b>When nobody waits for a free designer or front-end engineer.</dd></div>
    </dl>
  </div>
</section>

<section class="wrap section split" id="how">
  <div class="split-side">
    ${eyebrow('How it works')}
    <h2 class="h2-sm">One month from first call<br />to a team that builds</h2>
    <p class="lead">Audit, code base, instructions and training. You can stop at any stage.</p>
    ${checks(['Free audit', 'Stop at any stage', 'Hosted mocks', 'Training included'])}
    ${cta('Book a free audit')}
  </div>
  <ol class="steps">
    ${step('01', 'Week 1', 'Free', 'Audit', 'We look at your product, code and the way ideas become features today.', 'a clear view of what has to change, and what your team could build first.', 'Not convinced? Stop here and pay nothing. You can come back later.')}
    ${step('02', 'Week 2', '$3,250', 'Proof sprint', 'We take one real idea from your team and build it the new way, in your product’s own style.', 'a working mock your whole company can open.', 'Still not sure? Stop here. You’ve only paid for the sprint.')}
    ${step('03', 'Week 3', '', 'Build', 'We create the code base: your components, your rules, instructions for people and agents, and a place to host mocks.', 'a system that keeps every prompt on standard.')}
    ${step('04', 'Week 4', '$21,600 for weeks 3 and 4', 'Training', 'We train your people on it, whatever their job is, and show your engineers how to take the code in.', 'a team that builds without us.')}
  </ol>
</section>

<section class="wrap section">
  ${head('Hosted mocks', 'Show the idea, <em class="serif">not a document</em>')}
  <div class="share-card">
    <div><h2>Every mock gets a link<br />your company can open</h2><p>Send it to a colleague or a customer. They click through the real thing, so feedback arrives before engineering starts.</p></div>
    <div class="share-vis" aria-hidden="true">
      <div class="mock"><span>orders-late-first</span><small>Priya, Support</small></div>
      <div class="mock"><span>revenue-at-top</span><small>Dana, CEO</small></div>
      <div class="mock"><span>report-damage</span><small>Sam, Janitor</small></div>
      <div class="mock"><span>refund-flow-v3</span><small>Agent</small></div>
    </div>
  </div>
</section>

<section class="wrap section">
  ${head('Compare', 'Anyone can code vs. <em class="serif">the usual team</em>')}
  <div class="table-scroll" tabindex="0" role="region" aria-label="Comparison"><table class="compare">
    <thead><tr><td></td><th scope="col">Anyone can code</th><th scope="col">The usual team</th><th scope="col">AI tools on their own</th></tr></thead>
    <tbody>
      <tr><th scope="row">Who can start</th><td>${tick}Anyone, and your agents</td><td>Product and design</td><td>Anyone</td></tr>
      <tr><th scope="row">Front end</th><td>${tick}Your components, your rules</td><td>Built by an engineer</td><td>Different every time</td></tr>
      <tr><th scope="row">Handoffs</th><td>${tick}One, to back end</td><td>Four or more</td><td>Usually a rebuild</td></tr>
      <tr><th scope="row">Seeing the idea</th><td>${tick}A link the company can open</td><td>A picture in a document</td><td>On one person’s laptop</td></tr>
      <tr><th scope="row">Pace</th><td>${tick}Up to 10 times faster</td><td>Depends on the queue</td><td>Fast, until engineering sees it</td></tr>
    </tbody></table></div>
</section>

<section class="wrap section" id="pricing">
  ${head('Pricing', 'Pay as you’re <em class="serif">convinced</em>')}
  <div class="prices">
    <div class="price"><h3>Audit</h3><b>$0</b><p>See where ideas get stuck and what your team could build first.</p><span>Week 1</span></div>
    <div class="price"><h3>Proof sprint</h3><b>$3,250</b><p>One real idea from your team, built and hosted.</p><span>Week 2</span></div>
    <div class="price"><h3>Build and training</h3><b>$21,600</b><p>The full code base, instructions, hosting for mocks and training for your team.</p><span>Weeks 3 and 4</span></div>
  </div>
  <div class="total"><p><b>$24,850</b> for everything, proof sprint included.</p>${cta('Start with the audit')}</div>
</section>

<section class="wrap section">
  ${head('Proof', 'The companies <em class="serif">behind this</em>', 'left')}
  <dl class="proof">
    <div><dt>Raapid</dt><dd>We’re setting it up for their team now.</dd></div>
    <div><dt>Sparsa</dt><dd>We’ve implemented the system in their company.</dd></div>
    <div><dt>Uber and Salesforce</dt><dd>We’ve worked closely with both. They already work this way, and it’s where our approach comes from.</dd></div>
  </dl>
</section>

${book({ title: 'Which idea has <em class="serif">waited longest?</em>', text: 'Bring it to the audit. We’ll show you how someone on your team could build it.', service: 'anyone-can-code' })}
${faq('Questions about <em class="serif">anyone can code</em>', [
  ['Do we still need engineers?', 'Yes. You need back-end engineers to connect services to the code and build any capability that doesn’t exist yet. They stop spending time on front-end rebuilds.'],
  ['Can someone with no technical background really use it?', 'Yes. They describe what they want in plain words. The system picks the components and applies your rules, and the training covers the rest.'],
  ['Can AI agents use it too?', 'Yes. Agents follow the same instructions as people, so they can explore ideas and build mocks to the same standard.'],
  ['What happens after the free audit?', 'You decide. Go ahead with the proof sprint, or come back later once you’ve made a decision.'],
  ['What does it cost in total?', 'The audit is free. The proof sprint is $3,250. The build and training are $21,600. Together that’s $24,850.'],
])}`;

export default {
  path: 'anyone-can-code/',
  title: 'Anyone can code | Superthincr AI services',
  description: 'Let anyone in your company turn an idea into front-end code your engineers can ship. Set up in 1 month, starting with a free audit.',
  body,
};
