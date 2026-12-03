# Healthy Coffee House

A complete five-page, responsive cafe website built with HTML5, CSS3 and vanilla JavaScript. No frontend frameworks, build step or runtime packages are required.

## Run locally

Open `index.html` directly in a browser, or start a local server from this folder:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000. Deploy by uploading this folder to any static website host. This delivery is local; it has not been published.

## Structure

- `index.html`: homepage, speciality and featured menu
- `menu.html`: 18 sample items and category filters
- `about.html`: cafe introduction and health-focused choices
- `booking.html`: reservation enquiry preview
- `contact.html`: contact details, enquiry preview and Google Maps
- `css/style.css`: shared design and responsive breakpoints
- `js/main.js`: navigation, shared helpers and contact form
- `js/menu.js`: editable product array, cards and category filtering
- `js/booking.js`: booking validation and IST time slots
- `assets/images/`: downloaded photographs, grouped by hero, products and about; image source URLs are in `SOURCES.md`

## Edit content

Edit the `products` array at the top of `js/menu.js` to change names, descriptions, prices (numbers in rupees), categories, alt text and image paths. The homepage uses selected products from that array. All products and prices are explicitly samples. Stock photographs are illustrative, not actual cafe products or interiors. Confirm actual ingredients and availability with the business.

Business information appears in each HTML page's footer and relevant page content. Update all five pages together when changing the address, phone or email. Also update `cafeEmail` in `js/main.js`, the phone in `js/booking.js`, and both Google Maps URLs in `contact.html`. The supplied phone `945448449` and email `helthycoffeehouse@gmail.com` are preserved exactly. No opening hours or social accounts are assumed.

Colours, typography and spacing are configured in `css/style.css`. Google Fonts is optional: the browser falls back to Arial and Georgia without a connection. Photographs are local; Google Maps requires internet access.

## Forms and future integration

Both forms validate locally and display an enquiry preview. They do not send, store or confirm reservations/messages. The email link opens the visitor's own email client; the visitor must send the message. A cafe response is still required to confirm a booking. No personal information is stored in localStorage or cookies.

Booking dates and times use Asia/Kolkata (IST), including for visitors abroad. Past dates and elapsed slots are unavailable. Time slots are in 30-minute intervals throughout the day because business hours have not been supplied; these are preferences, not availability. Guests are limited to 1–50 for this demo, not as a claim about cafe capacity.

To integrate a backend, replace the local preview flow in the submit handlers with a secure API request; add server-side validation, actual opening hours, availability, duplicate prevention and clear success/failure responses. Only confirm a reservation after a successful server response.

## Verification

Verified in the local Chromium-based browser:

- All five pages and navigation; mobile navigation toggle.
- Category counts: All 18, Food 5, Coffee 4, Beverages 4, Healthy Meals 5.
- Booking required fields, malformed phone, past-date rejection, future 30-minute slots, and enquiry details.
- Contact required fields and enquiry preview; neither form transmits a message.
- No horizontal overflow at 320, 390 and 768 pixel viewport settings; desktop design inspected at 1440 pixels.
- All 18 product photographs loaded; Google Maps rendered the Yamuna Vihar area.
- JavaScript syntax checks and browser console checks passed.

Responsive checks use browser viewport emulation, not physical Android or iOS devices. The supplied address is used as a map search; the exact cafe entrance has not been independently geocoded.
