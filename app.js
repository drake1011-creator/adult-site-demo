// Basic interactivity for demo template (client-side only)
document.getElementById('year').textContent = new Date().getFullYear();

function toggleMobileNav(){
  const el = document.getElementById('mobileNav');
  const hidden = el.getAttribute('aria-hidden') === 'true';
  el.style.display = hidden ? 'flex' : 'none';
  el.setAttribute('aria-hidden', !hidden);
}

function subscribeDemo(e){
  e.preventDefault();
  alert('Subscribe demo — hook this form to your backend or email provider.');
  return false;
}

function contactDemo(e){
  e.preventDefault();
  alert('Contact demo — messages are not sent in this starter package.');
  return false;
}

// Age gate (client-side demo only)
const ageGate = document.getElementById('ageGate');
const enterBtn = document.getElementById('enterBtn');
const leaveBtn = document.getElementById('leaveBtn');
const bdate = document.getElementById('bdate');

function calculateAge(dob){
  if(!dob) return null;
  const birth = new Date(dob);
  if(isNaN(birth)) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if(m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

enterBtn && enterBtn.addEventListener('click', ()=>{
  const age = calculateAge(bdate.value);
  if(age === null){ alert('Please enter a valid birthdate.'); return; }
  if(age >= 18){
    try{ localStorage.setItem('age_verified_demo','true'); }catch(e){}
    ageGate.style.display = 'none';
  } else {
    alert('You must be at least 18 to enter.');
    window.location.href = 'https://www.google.com';
  }
});

leaveBtn && leaveBtn.addEventListener('click', ()=>{ window.location.href='https://www.google.com'; });

// If previously verified then hide
try{
  if(localStorage.getItem('age_verified_demo') === 'true') ageGate.style.display = 'none';
}catch(e){}
