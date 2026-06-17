document.addEventListener('DOMContentLoaded', () => {

    // 1. HIGH-CONVERTING ESTIMATE FORM HANDLER
    const leadForm = document.getElementById('leadForm');

    if (leadForm) {
        leadForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Securely halts structural page reloads

            const name = document.getElementById('userName').value.trim();
            const phone = document.getElementById('userPhone').value.trim();
            const service = document.getElementById('serviceType').value;

            if (!name || !phone || !service) {
                alert('Please ensure all form spaces are populated.');
                return;
            }

            // Client Visual Feedback Simulated Message
            alert(`Quote Request Received!\n\nThank you, ${name}. Your request for an estimate has been simulated. When deployed for a client, this securely dispatches all intake details directly to their email inbox.`);
            
            leadForm.reset();
        });
    }

    // 2. BULLETPROOF FAQ ACCORDION ENGINE
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            const isOpen = currentItem.classList.contains('active');

            // DEFENSIVE LOOP: Closes any other open FAQ items first to keep the layout tidy
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.icon').textContent = '+';
            });

            // Toggle the targeted item state cleanly
            if (!isOpen) {
                currentItem.classList.add('active');
                question.querySelector('.icon').textContent = '−';
            }
        });
    });
});