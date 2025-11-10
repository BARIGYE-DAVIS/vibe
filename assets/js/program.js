// Program filtering and interactions for qualifications page

document.addEventListener('DOMContentLoaded', function() {
    // Program filtering functionality
    const filterBtns = document.querySelectorAll('[data-filter]');
    const programCards = document.querySelectorAll('.program-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter programs
            programCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Program enrollment tracking
    document.querySelectorAll('a[href*="enroll.html"]').forEach(link => {
        link.addEventListener('click', function() {
            const programTitle = this.closest('.card').querySelector('.card-title').textContent;
            console.log('Program enrollment initiated:', programTitle);
        });
    });
    
    // Contact form tracking for corporate training
    document.querySelectorAll('a[href*="contact.html"]').forEach(link => {
        link.addEventListener('click', function() {
            if (this.textContent.includes('Request Quote')) {
                const programTitle = this.closest('.card').querySelector('.card-title').textContent;
                console.log('Corporate training quote requested:', programTitle);
            }
        });
    });
});