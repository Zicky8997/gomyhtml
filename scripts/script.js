
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contact form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Check if all fields are filled
            if (!name || !email || !subject || !message) {
                alert('Veuillez remplir tous les champs du formulaire.');
                return;
            }

            // Check if email is valid
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }

            // Save to localStorage (optional)
            const contactData = {
                name: name,
                email: email,
                subject: subject,
                message: message,
                date: new Date().toLocaleString()
            };

            // Get existing contacts
            let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
            contacts.push(contactData);
            localStorage.setItem('contacts', JSON.stringify(contacts));

            // Show success alert
            alert('Message envoyé avec succès ! Merci pour votre contact.');

            // Reset form
            contactForm.reset();
        });
    }
});
