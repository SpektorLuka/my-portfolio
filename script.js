// Prikaz trenutne godine u footeru
document.getElementById('year').textContent = new Date().getFullYear();


// Formular - pritisak na dugme
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', function(e){
e.preventDefault(); // ne šalje se stvarno (nemamo server)
const name = document.getElementById('name').value.trim();
formMsg.textContent = `Hvala ${name}! Poruka je primljena (lokalno).`;
formMsg.classList.remove('hidden');
// očisti formu
form.reset();
});