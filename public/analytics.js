'use strict';
// Google Analytics 4 for aCTOr Advisory. Tracks page views, booking clicks and form submissions.
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
window.gtag('js', new Date());
window.gtag('config', 'G-1ZD2FE6RG9');

document.addEventListener('click', event => {
  const link = event.target.closest && event.target.closest('[data-track="book_consultation"]');
  if (!link) return;
  window.gtag('event', 'book_consultation', {
    link_location: link.classList.contains('book-cta') ? 'contact_section' : 'header',
    page_path: location.pathname,
    transport_type: 'beacon'
  });
});
