document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for consult buttons
    document.querySelectorAll('.quick-consult').forEach(button => {
        button.addEventListener('click', function() {
            alert('Consultation requested for ' + 
                  this.closest('.service-container').querySelector('h3').textContent);
        });
    });
});