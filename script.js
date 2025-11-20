// Image Error Handling - Fallback for Unsplash images
document.addEventListener('DOMContentLoaded', function() {
    const projectImages = document.querySelectorAll('.project-image');
    const fallbackImages = {
        'AI-Powered Research Assistant': 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&auto=format',
        'Full-Stack Web Application': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop&auto=format',
        'Voice-Enabled Application': 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&h=400&fit=crop&auto=format'
    };
    
    projectImages.forEach(img => {
        img.addEventListener('error', function() {
            const alt = this.alt;
            if (fallbackImages[alt]) {
                this.src = fallbackImages[alt];
            } else {
                // Generic fallback - create a colored placeholder
                this.style.backgroundColor = '#e5e7eb';
                this.style.display = 'flex';
                this.style.alignItems = 'center';
                this.style.justifyContent = 'center';
                this.alt = 'Image not available';
            }
        });
        
        // Add loading state
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Set initial opacity for smooth fade-in
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Dark Mode Toggle Functionality
(function() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply the saved theme on page load
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }
    
    // Toggle dark mode on button click
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Apply new theme
            htmlElement.setAttribute('data-theme', newTheme);
            
            // Save preference to localStorage
            localStorage.setItem('theme', newTheme);
            
            // Add a visual feedback animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
})();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Button Click Event
const contactBtn = document.getElementById('contactBtn');
if (contactBtn) {
    contactBtn.addEventListener('click', function() {
        const contactSection = document.getElementById('contact');
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Add a visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Copy Email Button Click Event
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function() {
        const email = 'msparulekar@gmail.com';
        
        // Copy to clipboard
        navigator.clipboard.writeText(email).then(() => {
            // Visual feedback
            const originalText = this.textContent;
            this.textContent = 'Email Copied! ✓';
            this.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy email:', err);
            alert('Failed to copy email. Please copy manually: ' + email);
        });
    });
}

// Project Details Modal
const projectDetails = {
    project1: {
        title: 'AI-Powered Research Assistant',
        description: 'Built an intelligent research assistant using Langchain and Tavily API for real-time information retrieval. Integrated Whisper STT for voice input and implemented a modern UI with Shadcn/UI components.',
        features: [
            'Real-time information retrieval using Tavily API',
            'Voice input support with Whisper STT',
            'Modern UI built with Shadcn/UI',
            'Langchain integration for AI processing',
            'Responsive design for all devices'
        ],
        technologies: ['Langchain', 'Tavily API', 'Whisper STT', 'Shadcn/UI', 'React', 'JavaScript']
    },
    project2: {
        title: 'Full-Stack Web Application',
        description: 'Developed a scalable web application with modern architecture. Features include real-time data synchronization, user authentication, and responsive design. Built with React frontend and Supabase backend.',
        features: [
            'Real-time data synchronization',
            'User authentication and authorization',
            'Responsive design for mobile and desktop',
            'Scalable architecture',
            'Modern React patterns and best practices'
        ],
        technologies: ['React', 'Supabase', 'JavaScript', 'CSS3', 'HTML5']
    },
    project3: {
        title: 'Voice-Enabled Application',
        description: 'Created a voice-enabled application using Whisper STT for speech-to-text conversion. Integrated with Verbal framework for natural language processing and built an intuitive user interface.',
        features: [
            'Speech-to-text conversion with Whisper STT',
            'Natural language processing with Verbal',
            'Intuitive user interface',
            'Real-time voice processing',
            'Cross-platform compatibility'
        ],
        technologies: ['Whisper STT', 'Verbal', 'V0', 'JavaScript', 'React']
    }
};

function showProjectDetails(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modal-body');
    const project = projectDetails[projectId];
    
    if (project) {
        modalBody.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <h4 style="margin-top: 1.5rem; margin-bottom: 1rem; color: var(--primary-color);">Key Features:</h4>
            <ul style="list-style-position: inside; color: var(--text-light); line-height: 2;">
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <h4 style="margin-top: 1.5rem; margin-bottom: 1rem; color: var(--primary-color);">Technologies Used:</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${project.technologies.map(tech => `<span style="background-color: var(--bg-light); color: var(--primary-color); padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.85rem; font-weight: 500;">${tech}</span>`).join('')}
            </div>
        `;
        modal.style.display = 'block';
    }
}

// Close modal when clicking the X
const closeModal = document.querySelector('.close-modal');
if (closeModal) {
    closeModal.addEventListener('click', function() {
        const modal = document.getElementById('projectModal');
        modal.style.display = 'none';
    });
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (window.scrollY > 50) {
        if (isDark) {
            navbar.style.backgroundColor = 'rgba(17, 24, 39, 0.95)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '';
        navbar.style.backdropFilter = 'none';
    }
});

// Add active state to navigation links
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});


