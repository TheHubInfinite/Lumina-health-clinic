/* 
   Shree Ji Town - Gallery Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const captionText = document.getElementById('modal-caption');
    const closeBtn = document.querySelector('.close-modal');

    // 1. Reveal Animation on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered delay for items
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                }, index % 3 * 150);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    galleryItems.forEach(item => {
        observer.observe(item);
    });

    // 2. Lightbox Mechanism
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.overlay span').innerText;
            
            modal.style.display = "block";
            modalImg.src = img.src;
            captionText.innerHTML = caption;
            
            // Disable scroll when modal is open
            document.body.style.overflow = 'hidden';
        });
    });

    // 3. Close Modal
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal on click outside image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    });

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = 'auto'; // Re-enable scroll
    }
});
