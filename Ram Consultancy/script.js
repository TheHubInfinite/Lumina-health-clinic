// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Form Submission Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple UI feedback
        const btn = document.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = "Sending...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            alert('Thank you! Ram Consultancy has received your inquiry.');
            btn.innerHTML = originalText;
            btn.style.opacity = "1";
            contactForm.reset();
        }, 1500);
    });
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- Ram Consultancy AI Connection ---
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

function appendMessage(sender, text, className) {
    const div = document.createElement("div");
    div.className = className;
    div.innerHTML = `<strong>${sender}</strong>${text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function handleAIChat() {
    const message = userInput.value.trim();
    if (!message) return;

    // 1. Show User Message
    appendMessage("You", message, "user-msg");
    userInput.value = "";

    try {
        // 2. Talk to Backend (localhost:3000)
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        // 3. Show Result from Hugging Face
        if (data.reply) {
            appendMessage("Ram Expert", data.reply, "ai-msg");
        }
    } catch (error) {
        console.error("Backend Error:", error);
        appendMessage("System", "Backend not connected. Check VS Code Terminal.", "ai-msg");
    }
}

// Listen for clicks and Enter key
if (sendBtn) sendBtn.addEventListener("click", handleAIChat);
if (userInput) userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") handleAIChat(); });