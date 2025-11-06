// גלילה חלקה
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// טופס – שמירה מקומית + הודעה
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = this[0].value;
  const email = this[1].value;
  const message = this[2].value;

  // שמירה ב-localStorage (לדוגמה)
  const data = { name, email, message, date: new Date().toLocaleString('he-IL') };
  localStorage.setItem('contact_' + Date.now(), JSON.stringify(data));

  document.getElementById('formMessage').textContent = 
    `תודה ${name}! ההודעה נשלחה ונשמרה. אחזור אליך בקרוב.`;
  
  this.reset();
});