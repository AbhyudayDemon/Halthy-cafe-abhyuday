// All reservation preferences are interpreted in the cafe's timezone, not the visitor's.
// Integration point: replace the local preview with a secure API request when a backend exists.
function indiaNow(now = new Date()) {
 const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const values = Object.fromEntries(parts.map(p => [p.type,p.value]));
 return {date:`${values.year}-${values.month}-${values.day}`,time:`${values.hour}:${values.minute}`};
}
const bookingForm = document.querySelector('#booking-form');
const dateField = document.querySelector('#booking-date');
const timeField = document.querySelector('#booking-time');
bookingForm.addEventListener('input',()=>{document.querySelector('#booking-result').hidden=true;});
function refreshSlots() {
 const now = indiaNow(); dateField.min = now.date;
 const previous = timeField.value; timeField.replaceChildren(new Option('Select preferred time',''));
 timeField.disabled = !dateField.value || dateField.value < now.date;
 if(timeField.disabled) return;
 for(let hour=0;hour<24;hour++) for(const minute of [0,30]) {
  const value = String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0');
  if(dateField.value === now.date && value <= now.time) continue;
  const label = `${hour%12||12}:${String(minute).padStart(2,'0')} ${hour<12?'AM':'PM'}`;
  timeField.add(new Option(label,value));
 }
 if([...timeField.options].some(o=>o.value===previous)) timeField.value=previous;
 if(timeField.options.length===1) timeField.options[0].textContent='No future slots today; choose another date';
}
refreshSlots(); dateField.addEventListener('change',refreshSlots);
window.addEventListener('focus',refreshSlots);
setInterval(refreshSlots,30000);
bookingForm.addEventListener('submit',e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(bookingForm));
 const error=document.querySelector('#booking-error'); error.textContent='';
 const fail=(message,field)=>{error.textContent=message;field.focus();};
 if(data.name.trim().length<2) return fail('Please enter a name with at least two characters.',bookingForm.elements.name);
 if(!validMobile(data.mobile)) return fail('Please enter a valid mobile number with 9–15 digits.',bookingForm.elements.mobile);
 if(!Number.isInteger(Number(data.guests))||Number(data.guests)<1||Number(data.guests)>50) return fail('Please select between 1 and 50 guests.',bookingForm.elements.guests);
 const now=indiaNow();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||data.date<now.date) {refreshSlots();return fail('Please choose today or a future date.',dateField);}
 if(!/^([01]\d|2[0-3]):(00|30)$/.test(data.time)||data.date===now.date&&data.time<=now.time) {refreshSlots();return fail('Please choose a future 30-minute time slot.',timeField);}
 if(!bookingForm.checkValidity()) {bookingForm.reportValidity();return;}
 const result=document.querySelector('#booking-result');result.replaceChildren();
 const heading=document.createElement('h3');heading.textContent='Booking enquiry preview ready';
 const status=document.createElement('p');status.textContent='This is not a confirmed reservation. Nothing has been sent or saved. Send this enquiry by email or call 945448449; your request will be pending cafe confirmation.';
 const list=document.createElement('dl');
 const date=new Date(data.date+'T12:00:00+05:30').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'});
 const details=[['Name',data.name.trim()],['Mobile',data.mobile.trim()],['Email',data.email.trim()||'Not provided'],['Guests',data.guests],['Date',date],['Time',data.time+' IST'],['Special requests',data.requests.trim()||'None']];
 details.forEach(([label,value])=>appendDetail(list,label,value));
 result.append(heading,status,list,emailEnquiry('Table booking enquiry',details.map(([label,value])=>`${label}: ${value}`).join('\n')+'\n\nPlease confirm availability.'));
 result.hidden=false;result.focus();
});
