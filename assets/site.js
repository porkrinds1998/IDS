const pages = [
  [
    "/",
    "Data Automation & Reporting",
    "Integral Data Systems helps small and midsize businesses in South Carolina and across the U.S. automate PDF extraction, Excel reporting, and Salesforce workflows.",
    "home data automation"
  ],
  [
    "/services/",
    "Data Automation Services",
    "Compare PDF extraction, Excel and VBA, Power BI reporting, Altair Monarch, Salesforce development, process automation, and web scraping services.",
    ""
  ],
  [
    "/services/pdf-data-extraction/",
    "PDF data extraction",
    "Pull line items from invoices, statements, and shipping reports into a spreadsheet. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "documents parsing tables cleanup"
  ],
  [
    "/services/business-process-automation/",
    "Business process automation",
    "Automate recurring handoffs, from receiving a file to sending a report for review. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "workflows manual tasks operations"
  ],
  [
    "/services/reporting-dashboards/",
    "Reporting & dashboards",
    "Build Excel and Power BI reports that show what changed and where to look next. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "power bi automated dashboard kpi"
  ],
  [
    "/services/altair-monarch/",
    "Altair Monarch & MDPS",
    "Build or repair Monarch models and Data Prep Studio workspaces for recurring reports. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "data prep studio report mining monarch classic models"
  ],
  [
    "/services/salesforce/",
    "Salesforce administration & development",
    "Configure Salesforce, build flows, and fix processes that slow down your team. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "crm admin flow apex salesforce development"
  ],
  [
    "/services/excel-vba/",
    "Excel & VBA development",
    "Replace repeated workbook edits with formulas, refreshable queries, and macros. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "microsoft spreadsheets macros power query"
  ],
  [
    "/services/web-scraping/",
    "Web scraping & data feeds",
    "Collect public product listings, prices, and other web data in a consistent format. Work with Integral Data Systems in South Carolina or remotely across the U.S.",
    "website extraction pricing tracking scripts"
  ],
  [
    "/portfolio/",
    "PDF to Sales Report Demo",
    "Watch a PDF extraction workflow turn monthly shipping records into sales by composer, region, and month.",
    "demo video portfolio case study pdf music"
  ],
  [
    "/pricing/",
    "Pricing & Turnaround Times",
    "Estimate hourly data preparation, compare dashboard and web scraping prices, and review 24-hour and 48-hour service options.",
    "rates fees quote price cost calculator fast urgent support rewards referral"
  ],
  [
    "/faq/",
    "Frequently Asked Questions",
    "Answers about data automation projects, software, pricing, file handling, turnaround, and remote support.",
    "faq timing software files audit help privacy turnaround turnaround time quote delivery business days support licensing"
  ],
  [
    "/contact/",
    "Contact & Free Data Process Audit",
    "Request a free 30-minute review of your reporting process or a quote from Integral Data Systems. Based in South Carolina and serving the U.S.",
    "contact email schedule consultation audit request quote"
  ]
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('#menu'), nav = $('#nav'), sub = $('#sub'), dropdown = $('.dropdown button');
const narrow = matchMedia('(max-width:940px)');

function expand(trigger, area, open) {
  trigger.setAttribute('aria-expanded', String(open));
  area.hidden = !open;
}
function closeNavigation() {
  expand(dropdown, sub, false);
  expand(menu, nav, !narrow.matches);
}
menu.hidden = false;
closeNavigation();
narrow.addEventListener('change', closeNavigation);
menu.onclick = () => {
  expand(dropdown, sub, false);
  expand(menu, nav, nav.hidden);
  if (!nav.hidden) nav.querySelector('a').focus();
};
dropdown.onclick = () => expand(dropdown, sub, sub.hidden);
document.addEventListener('click', event => {
  if (!event.target.closest('.dropdown')) expand(dropdown, sub, false);
  if (!event.target.closest('header')) closeNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!sub.hidden) {
    expand(dropdown, sub, false);
    dropdown.focus();
  } else if (narrow.matches && !nav.hidden) {
    closeNavigation();
    menu.focus();
  }
});

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const matches = (text, query) => normalize(query).split(' ').every(word => normalize(text).includes(word));
const dialog = $('dialog'), query = $('#query'), results = $('#results');
function search() {
  const hits = pages.filter(page => matches(page.join(' '), query.value));
  results.replaceChildren();
  for (const [url, label] of hits) {
    const a = document.createElement('a');
    a.href = url;
    a.textContent = label;
    results.append(a);
  }
  if (!hits.length) results.textContent = 'No results. Try a service name or a shorter phrase.';
}
$('#find').hidden = false;
$('#find').onclick = () => {
  closeNavigation();
  query.value = '';
  search();
  dialog.showModal();
  query.focus();
};
$('#dismiss').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});
query.oninput = search;
if ($('#filter')) {
  $('#filter').hidden = false;
  $('#filter input').oninput = event => {
    const list = all('details');
    list.forEach(el => { el.hidden = !matches(el.textContent, event.target.value); });
    $('#empty').hidden = list.some(el => !el.hidden);
  };
}

if ($('.tabs')) {
  $('.tabs').hidden = false;
  all('.tabs button').forEach((button, index) => {
    button.onclick = () => {
      all('.tabs button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      all('.output > div').forEach((el, i) => { el.hidden = i !== index; });
    };
  });
}

if ($('#estimate')) {
  const kind = $('#kind'), hours = $('#hours'), output = $('output');
  const money = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 });
  function calculate() {
    const i = Number(kind.value);
    const months = i === 3;
    const rate = [60, 0, 0, 200, 80, 100][i];
    $('#quantity').hidden = !rate;
    $('#quantity span').textContent = months ? 'Months of support' : 'Estimated hours';
    const qty = hours.valueAsNumber;
    if (rate && (!hours.validity.valid || !Number.isSafeInteger(rate * qty))) {
      output.textContent = 'Check quantity';
      $('#explain').textContent = 'Enter a positive whole number within range.';
      return;
    }
    output.textContent = rate ? money.format(qty * rate) : i === 1 ? 'From $300' : '$300 to $900';
    const detail = $('.rates tbody').rows[i].cells[2].textContent;
    $('#explain').textContent = (rate ? 'Estimate at $' + rate + (months ? ' per month. ' : ' per hour. ') : '') + detail;
  }
  $('#estimate').hidden = false;
  kind.onchange = () => { hours.value = kind.value === '3' ? '1' : '4'; calculate(); };
  hours.oninput = calculate;
  calculate();
}

const form = $('form');
if (form) {
  const slug = new URLSearchParams(location.search).get('service');
  const option = all('option[data-slug]').find(o => o.dataset.slug === slug);
  if (option) option.selected = true;
  const message = form.elements.message;
  function validate() {
    message.setCustomValidity(message.value.trim().length < 10 ? 'Please describe your project in at least 10 characters.' : '');
  }
  message.oninput = validate;
  form.onsubmit = async event => {
    event.preventDefault();
    validate();
    if (!form.reportValidity()) return;
    const send = form.querySelector('button');
    if (send.disabled) return;
    send.disabled = true;
    $('#status').textContent = 'Sending…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const data = new FormData(form);
      data.set('email', data.get('businessEmail'));
      const response = await fetch(form.action, {
        method:'POST', body:data, headers:{Accept:'application/json'}, signal:controller.signal
      });
      if (!response.ok) throw Error('Request failed');
      form.reset();
      $('#status').textContent = 'Thank you. Your request was sent. We’ll reply by email.';
    } catch {
      $('#status').textContent = 'We couldn’t confirm delivery. Your message is still here. Please email inquiries@integraldata.info if you need help.';
    } finally {
      clearTimeout(timeout);
      send.disabled = false;
    }
  };
}

const canvas = $('#terrain');
if (canvas) {
  // Sample a height field in perspective. The dots stay on the same grid as the
  // surface moves, so resizing or pausing does not change the underlying pattern.
  const ctx = canvas.getContext('2d');
  const control = $('#motion');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let running = !reduced.matches, visible = false, frame, last = 0, phase = 0;
  let width, height, columns, rows;
  const {sin, cos, exp, PI} = Math;
  const hill = x => exp(-x*x);
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const t = phase;
    const spacing = width / columns;
    for (let j = 0; j < rows; j++) {
      const z = j / (rows - 1);
      const depth = 1 + z * .55;
      const ripple = sin(z * 7 - t);
      const center = .61 + .08 * cos(6*z + t*.38);
      const ridge = (.38 + .02*cos(t)) * hill((z-.28)/.25);
      const front = .32 * hill((z-.79)/.21);
      const base = .435 + .402*z + .045*ripple;
      const offset = z * .23 + .027*ripple;
      const radius = spacing * (.117 + .143 * z);
      const tone = Math.round(111 - 60*z);
      ctx.fillStyle = 'rgb(0,' + tone + ',' + Math.round(208 - 66*z) + ')';
      ctx.beginPath();
      for (let i = -columns*.3; i < columns*1.2; i++) {
        const x = (i / columns - .5) * depth + .5 + offset;
        if (x < 0 || x > 1.01) continue;
        const a = Math.min(1, Math.max(0, (x-.04)*2.15));
        const y = .06 + .94*(base - ridge*hill((x-center)/.235)
          - front*hill((x-.365-.13*sin(z*6+t*.5))/.205)
          - .20*hill((x-1.09+.14*cos(z*5+t*.5))/.235)
          + .067*sin(8.8*x+z*6+t*.45) + .02*cos(17*x-9*z+t*.7));
        const r = radius*a;
        ctx.moveTo(x*width+r, y*height);
        ctx.arc(x*width, y*height, r, 0, 2*PI);
      }
      ctx.fill();
    }
  }
  function resize() {
    const dpr = Math.min(2, devicePixelRatio);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width*dpr;
    canvas.height = height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    columns = Math.min(172,Math.max(96,Math.round(width/5.8)));
    rows = Math.round(columns*.65);
    draw();
  }
  function tick(now) {
    if (now-last >= 55) {
      phase += Math.min(now-last,100) * .00036;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    control.setAttribute('aria-label', running ? 'Pause animation' : 'Play animation');
    if (running && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  resize();
  control.hidden = false;
  control.onclick = () => { running = !running; sync(); };
  reduced.onchange = () => { running = !reduced.matches; sync(); };
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  sync();
}
