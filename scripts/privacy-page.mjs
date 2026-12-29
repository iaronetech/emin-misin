import policy from '../src/i18n/privacyPolicy.json' with { type: 'json' };

// Use the same text as the offline policy in Profile. The public page works without JS.
const escapeText = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function article(lang) {
  const sections = policy[lang].map(({ title, body }) =>
    `<h3>${escapeText(title)}</h3><p>${escapeText(body)}</p>`).join('\n');
  return `<article lang="${lang}" id="${lang}">
    <h2>${escapeText(policy.labels[lang])}</h2>
    ${sections}
    <address>${escapeText(policy.developer)} · <a href="mailto:${escapeText(policy.contact)}">${escapeText(policy.contact)}</a></address>
  </article>`;
}

export function privacyPage() {
  return `<!doctype html>
<html lang="tr"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(policy.app)} | Gizlilik politikası · Privacy policy</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f4f7fc;color:#172d50;font:1rem/1.65 system-ui,sans-serif;overflow-wrap:anywhere}
main{max-width:48rem;margin:auto;padding:0 1.25rem 3rem}
header,article{padding-block:1.5rem}
header{display:flex;gap:.6rem;justify-content:space-between;align-items:center;flex-wrap:wrap;border-bottom:1px solid #b7c9e7}
nav{display:flex;gap:1.25rem}
a{color:#144bbd;text-underline-offset:.22em}
h1,h2,h3{line-height:1.25;letter-spacing:-.02em}
h1{font-size:clamp(1.7rem,5vw,2.35rem);margin:2rem 0 0}
h2{font-size:1.45rem;color:#144bbd;margin:0}
h3{font-size:1.12rem;margin:1.65rem 0 .5rem}
p{margin:0}
address{font-style:normal;margin-top:1.6rem;background:#e0ebff;padding:1rem;border-radius:.75rem}
article+article{border-top:1px solid #b7c9e7}
@media print{body{background:white;font-size:11pt}nav{display:none}h3{break-after:avoid}article+article{break-before:page}}
</style></head>
<body><main>
<header><strong>${escapeText(policy.developer)} · v${escapeText(policy.version)}</strong>
<nav><a href="#tr">Türkçe</a><a href="#en" lang="en">English</a></nav></header>
<h1>${escapeText(policy.app)}</h1>
${article('tr')}
${article('en')}
</main></body></html>`;
}
