// Shared navigation and enquiry helpers. Business details are kept as supplied.
const cafeEmail = 'helthycoffeehouse@gmail.com';
const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#navigation');
function closeNavigation() {
 navigation.classList.remove('open');
 toggle.setAttribute('aria-expanded', 'false');
 toggle.setAttribute('aria-label', 'Open navigation');
}
toggle?.addEventListener('click', () => {
 const open = navigation.classList.toggle('open');
 toggle.setAttribute('aria-expanded', String(open));
 toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', e => { if(e.key === 'Escape' && navigation.classList.contains('open')) { closeNavigation(); toggle.focus(); } });
document.addEventListener('click', e => { if(!e.target.closest('.site-header')) closeNavigation(); });
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
function validMobile(value) {
 return /^[+\d\s()-]+$/.test(value.trim()) && value.replace(/\D/g, '').length >= 9 && value.replace(/\D/g, '').length <= 15;
}
function appendDetail(list, label, value) {
 const dt = document.createElement('dt'); dt.textContent = label;
 const dd = document.createElement('dd'); dd.textContent = value;
 list.append(dt, dd);
}
function emailEnquiry(subject, body) {
 const link = document.createElement('a'); link.className = 'button';
 link.textContent = 'Open enquiry in email app';
 link.href = 'mailto:' + cafeEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
 return link;
}
const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('input', () => { document.querySelector('#contact-result').hidden = true; });
contactForm?.addEventListener('submit', e => {
 e.preventDefault();
 const data = new FormData(contactForm);
 const name = data.get('name').trim(), mobile = data.get('mobile').trim(), message = data.get('message').trim();
 const error = document.querySelector('#contact-error');
 error.textContent = '';
 if(name.length < 2) { error.textContent = 'Please enter a name with at least two characters.'; contactForm.elements.name.focus(); return; }
 if(!validMobile(mobile)) { error.textContent = 'Please enter a valid mobile number with 9–15 digits.'; contactForm.elements.mobile.focus(); return; }
 if(message.length < 10) { error.textContent = 'Please add a message of at least 10 characters.'; contactForm.elements.message.focus(); return; }
 const result = document.querySelector('#contact-result'); result.replaceChildren();
 const heading = document.createElement('h3'); heading.textContent = 'Your enquiry preview is ready';
 const status = document.createElement('p'); status.textContent = 'Not sent or saved. Open your email app below, then send the message yourself, or call 945448449.';
 const list = document.createElement('dl');
 appendDetail(list,'Name',name); appendDetail(list,'Mobile',mobile); appendDetail(list,'Message',message);
 result.append(heading,status,list,emailEnquiry('Cafe enquiry',`Name: ${name}\nMobile: ${mobile}\n\n${message}`));
 result.hidden = false; result.focus();
});
