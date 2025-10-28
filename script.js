// ===== ADMIN PANEL FUNCTIONS =====
function showAdmin() {
    document.getElementById('adminPanel').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function hideAdmin() {
    document.getElementById('adminPanel').style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
    clearForm();
}

function clearForm() {
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDesc').value = '';
    document.getElementById('projectTech').value = '';
    document.getElementById('projectDemo').value = '';
    document.getElementById('projectCode').value = '';
}

function addProject() {
    const title = document.getElementById('projectTitle').value.trim();
    const description = document.getElementById('projectDesc').value.trim();
    const technologies = document.getElementById('projectTech').value.split(',').map(t => t.trim()).filter(t => t !== '');
    const demoLink = document.getElementById('projectDemo').value.trim();
    const codeLink = document.getElementById('projectCode').value.trim();

    // Validation
    if (!title || !description || technologies.length === 0) {
        alert('❌ Please fill in all required fields: Title, Description, and Technologies');
        return;
    }

    const newProject = {
        id: Date.now(), // Unique ID
        title,
        description,
        technologies,
        demoLink: demoLink || '#',
        codeLink: codeLink || '#',
        dateAdded: new Date().toLocaleDateString()
    };

    // Add to projects grid
    addProjectToGrid(newProject);

    // Save to localStorage
    saveProjectToStorage(newProject);

    // Show success message
    showNotification('✅ Project added successfully!');

    // Close admin panel
    hideAdmin();
}

function addProjectToGrid(project) {
    const projectsGrid = document.querySelector('.projects-grid');
    
    const gradients = [
        'linear-gradient(135deg, #667eea, #764ba2)',
        'linear-gradient(135deg, #f093fb, #f5576c)',
        'linear-gradient(135deg, #4facfe, #00f2fe)',
        'linear-gradient(135deg, #43e97b, #38f9d7)',
        'linear-gradient(135deg, #fa709a, #fee140)',
        'linear-gradient(135deg, #a8edea, #fed6e3)'
    ];
    
    const gradient = gradients[Math.floor(Math.random() * gradients.length)];
    
    const projectCard = `
        <div class="project-card" data-project-id="${project.id}">
            <div class="project-image" style="background: ${gradient};">
                <div class="project-date">Added: ${project.dateAdded}</div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.demoLink}" class="btn btn-demo" target="_blank">Live Demo</a>
                    <a href="${project.codeLink}" class="btn btn-code" target="_blank">View Code</a>
                    <button class="btn-delete" onclick="deleteProject(${project.id})">Delete</button>
                </div>
            </div>
        </div>
    `;
    
    projectsGrid.innerHTML += projectCard;
}

function deleteProject(projectId) {
    if (confirm('🗑️ Are you sure you want to delete this project?')) {
        // Remove from DOM
        const projectElement = document.querySelector(`[data-project-id="${projectId}"]`);
        if (projectElement) {
            projectElement.remove();
        }
        
        // Remove from localStorage
        removeProjectFromStorage(projectId);
        
        showNotification('🗑️ Project deleted successfully!');
    }
}

function saveProjectToStorage(project) {
    let projects = JSON.parse(localStorage.getItem('myProjects') || '[]');
    projects.push(project);
    localStorage.setItem('myProjects', JSON.stringify(projects));
}

function removeProjectFromStorage(projectId) {
    let projects = JSON.parse(localStorage.getItem('myProjects') || '[]');
    projects = projects.filter(project => project.id !== projectId);
    localStorage.setItem('myProjects', JSON.stringify(projects));
}

function loadProjectsFromStorage() {
    const projects = JSON.parse(localStorage.getItem('myProjects') || '[]');
    const projectsGrid = document.querySelector('.projects-grid');
    
    if (projects.length > 0) {
        projectsGrid.innerHTML = ''; // Clear default content
        projects.forEach(project => addProjectToGrid(project));
    } else {
        // Show default message if no projects
        projectsGrid.innerHTML = `
            <div class="no-projects">
                <h3>No Projects Yet</h3>
                <p>Click the ⚡ button to add your first project!</p>
            </div>
        `;
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-gradient);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .no-projects {
        text-align: center;
        padding: 3rem;
        color: var(--text-secondary);
    }
    .project-date {
        position: absolute;
        bottom: 10px;
        right: 10px;
        background: rgba(0,0,0,0.7);
        color: white;
        padding: 0.3rem 0.6rem;
        border-radius: 4px;
        font-size: 0.7rem;
    }
`;
document.head.appendChild(notificationStyles);

// ===== EXISTING FUNCTIONS (Smooth Scroll, Navbar, etc.) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = width + '%';
                
                const percentageElement = progressBar.closest('.skill-item')?.querySelector('.skill-percentage');
                if (percentageElement) {
                    animatePercentageCounter(percentageElement, parseInt(width));
                }
            }
        });
    }, { threshold: 0.3 });

    progressBars.forEach(bar => progressObserver.observe(bar));
}

function animatePercentageCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + '%';
    }, 20);
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.project-card, .skill-category');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(element);
    });
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('.submit-btn');
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    if (name && email && message) {
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = 'Sending...';
        
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            submitBtn.innerHTML = '✓ Message Sent!';
            
            this.reset();
            
            setTimeout(() => {
                submitBtn.classList.remove('success');
                submitBtn.innerHTML = '<span class="btn-icon">📧</span> Send Message';
            }, 3000);
            
            showNotification('📧 Message sent successfully!');
        }, 2000);
        
    } else {
        submitBtn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            submitBtn.style.animation = '';
        }, 500);
        
        showNotification('❌ Please fill all fields!');
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', function() {
    loadProjectsFromStorage(); // Load saved projects
    initProgressBars();
    initScrollAnimations();
    updateActiveNavLink();
    
    console.log('🚀 Portfolio with Admin Panel loaded!');
    console.log('💻 Click the ⚡ button to add projects!');
});