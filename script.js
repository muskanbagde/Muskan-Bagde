document.getElementById('download-resume').addEventListener('click', function() {
    window.open('Muskan Bagde_Resume.pdf', '_blank');
});
// Optional: Contact form alert
document.querySelector('.contact-form').onsubmit = function(e) {
    e.preventDefault();
    alert('Message sent! Thank you for getting in touch.');
};
