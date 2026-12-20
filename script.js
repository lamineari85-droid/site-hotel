// ==========================================
// HÔTEL LUXE - JAVASCRIPT (NIVEAU DÉBUTANT)
// ==========================================

// 1. OUVRIR / FERMER LE MENU MOBILE
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');
});

// 2. FORMULAIRE DE CONTACT (alerte simple au clic)
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (event) {
    // Empêche le formulaire de vraiment s'envoyer (pas de serveur ici)
    event.preventDefault();

    // Récupération des valeurs saisies
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Vérification simple : tous les champs doivent être remplis
    if (nom === '' || email === '' || message === '') {
        alert('Veuillez remplir tous les champs.');
        return;
    }

    // Affichage d'un message de confirmation
    alert('Merci ' + nom + ' ! Votre message a bien été envoyé.');

    // On vide le formulaire après l'envoi
    contactForm.reset();
});

// 3. BOUTONS "RÉSERVER" (exemple simple)
const reserveButtons = document.querySelectorAll('.btn-small');

reserveButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        alert('Cette fonctionnalité sera connectée à la page de réservation.');
    });
});

console.log('Site Hôtel Luxe chargé avec succès !');