// Fills the pages in from my-info.js. You shouldn't need to edit this.
const inSubfolder = /\/(about|contact)(\/|$)/.test(location.pathname) && !document.getElementById('experience');
const ROOT = inSubfolder ? '../' : '';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const path = p => /^(https?:|data:)/.test(p) ? p : ROOT + p;
const bulletHTML = (points, gap) => (points || []).map(p => '● ' + esc(p)).join(gap);
const chunk = (list, n) => list.reduce((out, x, i) => { if (i % n === 0) out.push([]); out[out.length - 1].push(x); return out; }, []);

// Logo: your image, or your initials in a hexagon
function initialsLogo(text) {
  const size = text.length > 2 ? 112 : text.length > 1 ? 150 : 200;
  return 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="363" height="407" viewBox="0 0 363 407"><path d="M181.5 14 349 109v189L181.5 393 14 298V109Z" fill="#000" stroke="#ff4b4b" stroke-width="26"/><text x="181.5" y="${203 + size * 0.36}" font-family="Arial,Helvetica,sans-serif" font-weight="bold" font-size="${size}" fill="#ff4b4b" text-anchor="middle">${esc(text)}</text></svg>`);
}
const logo = MY_INFO.logoImage ? path(MY_INFO.logoImage) : initialsLogo(MY_INFO.initials);
document.querySelectorAll('[data-logo]').forEach(img => { img.src = logo; img.alt = MY_INFO.name; });
document.getElementById('favicon').href = logo;
document.title = MY_INFO.name;

// Footer and resume
const footerLinks = { github: MY_INFO.github, linkedin: MY_INFO.linkedin, email: MY_INFO.email && 'mailto:' + MY_INFO.email };
document.querySelectorAll('[data-link]').forEach(a => {
  const url = footerLinks[a.dataset.link];
  if (url) a.href = url; else a.style.display = 'none';
});
document.getElementById('footer-note').textContent = `© ${new Date().getFullYear()} ${MY_INFO.name}. All rights reserved.`;
document.querySelectorAll('.resume-link, .resume-button').forEach(a => {
  if (MY_INFO.resume) a.href = path(MY_INFO.resume);
  else if (a.classList.contains('resume-button')) a.style.visibility = 'hidden';
  else a.parentElement.style.display = 'none';
});

// Hide menu links for empty sections
['experience', 'projects', 'community', 'certification'].forEach(id => {
  const list = MY_INFO[id === 'certification' ? 'certifications' : id];
  if (list.length) return;
  document.querySelectorAll(`#nav-links [data-section="${id}"]`).forEach(a => {
    const li = a.parentElement;
    if (li.nextElementSibling?.classList.contains('divider')) li.nextElementSibling.remove();
    li.remove();
  });
  document.querySelectorAll(`[data-section-id="${id}"]`).forEach(el => { el.style.display = 'none'; });
  if (id === 'experience') document.querySelectorAll('.experience-container, .experience-text').forEach(el => { el.style.display = 'none'; });
});

// Home page
if (document.getElementById('experience')) {
  const photo = document.getElementById('home-photo');
  photo.src = path(MY_INFO.homePhoto); photo.alt = MY_INFO.name;

  document.querySelector('.experience-box-container').innerHTML = MY_INFO.experience.map(e => `
    <div class="experience-box">
      <img src="${esc(path(e.image))}" alt="" class="experience-image-small">
      <h3>${esc(e.title)}</h3>
      <p class="experience-company-date">${esc(e.company)} | <span class="grey-text">${esc(e.dates)}</span></p>
      <p class="experience-description">${bulletHTML(e.points, '<br><br>')}</p>
    </div>`).join('');

  const slides = (list, n, wrap, card) => (list.length ? chunk(list, n) : [[]]).map(g => `<div class="${wrap}">${g.map(card).join('')}</div>`).join('');
  document.querySelector('.carousel-track').innerHTML = slides(MY_INFO.community, 4, 'carousel-slide', c => `
    <div class="small-carousel-slide"><div class="community-box">
      <div class="community-front">
        <img src="${esc(path(c.image))}" alt="" class="community-image-small">
        <div class="community-content"><h3>${esc(c.name)}</h3><p class="community-company-role">${esc(c.role)}</p><p class="community-date">${esc(c.dates)}</p></div>
      </div>
      <div class="community-back"><ul class="community-points">${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    </div></div>`);
  document.querySelector('.carousel-certification-track').innerHTML = slides(MY_INFO.certifications, 3, 'carousel-certification-slide', c => `
    <div class="certificate-card">
      <div class="certificate-logo"><img src="${esc(path(c.image))}" alt=""></div>
      <div class="certificate-content">
        <h3 class="certificate-title">${esc(c.title)}</h3>
        <div class="certificate-tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="certificate-footer"><p class="certificate-date">${esc(c.date)}</p>${c.link ? `
          <a href="${esc(c.link)}" target="_blank" class="external-link"><img src="images/external-link.png" alt="View certificate" class="external-link-icon"></a>` : ''}</div>
      </div>
    </div>`);
  // No arrows when everything already fits on one slide
  if (MY_INFO.community.length <= 4) document.querySelectorAll('.carousel-button').forEach(b => { b.style.visibility = 'hidden'; });
  if (MY_INFO.certifications.length <= 3) document.querySelectorAll('.carousel-certification-button').forEach(b => { b.style.visibility = 'hidden'; });
}

// About page
if (document.getElementById('about-paragraphs')) {
  const photo = document.getElementById('about-photo');
  photo.src = path(MY_INFO.aboutPhoto); photo.alt = MY_INFO.name;
  document.getElementById('about-paragraphs').innerHTML = MY_INFO.about.map(esc).join('<br><br>');
}
