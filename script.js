// Loader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 800);
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
    }
});

// Typing Animation Logic
const typingText = document.getElementById('typing-text');
if (typingText) {
    const phrases = ["Transforming Lives.", "Creating Hope.", "Building Futures."];
    let i = 0, j = 0;
    function type() {
        if (i < phrases.length) {
            if (j < phrases[i].length) {
                typingText.innerHTML += phrases[i][j++];
                setTimeout(type, 80);
            } else {
                setTimeout(() => { typingText.innerHTML = ""; j = 0; i = (i + 1) % phrases.length; type(); }, 3000);
            }
        }
    }
    setTimeout(type, 1000);
}

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animations (Reveal)
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal, .card, .stat-card');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
            // Trigger counter if stat-card
            if (el.classList.contains('counter')) startCounter(el);
        }
    });
};
window.addEventListener('scroll', reveal);

// Counter Animation
function startCounter(el) {
    const target = +el.getAttribute('data-target');
    const count = +el.innerText;
    const speed = 200;
    const inc = target / speed;
    if (count < target) {
        el.innerText = Math.ceil(count + inc);
        setTimeout(() => startCounter(el), 1);
    } else {
        el.innerText = target + "+";
    }
}

// Parallax Effect Logic
const parallaxElements = document.querySelectorAll('.parallax-img');

const handleParallax = () => {
    parallaxElements.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.1;
        const rect = el.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Calculate how much the element is "out of view" from the center
        const scrollRatio = (rect.top + rect.height / 2 - viewportHeight / 2) / (viewportHeight / 2 + rect.height / 2);
        const translateY = scrollRatio * speed * 200; // Adjust multiplier for stronger/weaker effect
        
        el.style.transform = `translateY(${translateY}px)`;
    });
};
window.addEventListener('scroll', handleParallax);
window.addEventListener('resize', handleParallax); // Recalculate on resize

// Testimonial Slider Logic
const track = document.getElementById('testimonial-track');
if (track) {
    let index = 0;
    const items = track.children.length;
    setInterval(() => {
        index = (index + 1) % items;
        track.style.transform = `translateX(-${index * 100}%)`;
    }, 5000);
}

// Handle Dynamic Projects (Local Storage)
const projectContainer = document.getElementById('project-container');
const adminProjectList = document.getElementById('admin-project-list');
const blogContainer = document.getElementById('blog-container');
const adminBlogList = document.getElementById('admin-blog-list');
const recentBlogsContainer = document.getElementById('recent-blogs-container'); // New container for homepage recent blogs
const adminMsgList = document.getElementById('admin-message-list');

const loadData = () => {
    const projects = JSON.parse(localStorage.getItem('hopeRise_projects')) || [];
    const blogs = JSON.parse(localStorage.getItem('hopeRise_blogs')) || [];
    
    // If on homepage
    if (projectContainer) {
        projects.forEach((proj, index) => {
            const card = `
                <div class="card reveal active">
                    <img src="${proj.image}" alt="${proj.title}">
                    <div class="card-content">
                        <h3>${proj.title}</h3>
                        <p>${proj.description}</p>
                        <button class="btn-text" onclick="viewProgram(${index})">Read More →</button>
                    </div>
                </div>`;
            projectContainer.innerHTML += card;
        });
    }

    if (blogContainer) {
        blogs.forEach(blog => {
            const card = `
                <div class="card reveal active">
                    <img src="${blog.image}" alt="${blog.title}">
                    <div class="card-content">
                        <small>${blog.date}</small>
                        <h3>${blog.title}</h3>
                        <p>${blog.content}</p>
                        <button class="btn-text">Read More →</button>
                    </div>
                </div>`;
            blogContainer.innerHTML += card;
        });
    }
    
    // If on homepage, load latest 3 blog posts into recent-blogs-container
    if (recentBlogsContainer) {
        // Assuming newer posts are at the end of the array, get the last 3
        const latestBlogs = blogs.slice(-3).reverse(); // Get last 3 and reverse for newest-first display
        if (latestBlogs.length === 0) {
            recentBlogsContainer.innerHTML = '<p style="text-align: center; width: 100%; color: #94a3b8;">No recent blog posts yet. Check back soon!</p>';
        } else {
            latestBlogs.forEach(blog => {
                const originalIndex = blogs.indexOf(blog);
                const card = `
                    <div class="card reveal active">
                        <img src="${blog.image}" alt="${blog.title}">
                        <div class="card-content">
                            <small>${blog.date}</small>
                            <h3>${blog.title}</h3>
                            <p>${blog.content.substring(0, 100)}...</p>
                            <button class="btn-text" onclick="viewBlogPost(${originalIndex})">Read More →</button>
                        </div>
                    </div>`;
                recentBlogsContainer.innerHTML += card;
            });
        }
    }

    // If on Admin page
    if (adminProjectList) {
        adminProjectList.innerHTML = projects.map((proj, index) => `
            <div class="card" style="padding: 10px;">
                <h4>${proj.title}</h4>
                <button onclick="deleteProject(${index})" style="color: red; border: none; background: none; cursor: pointer;">Delete</button>
            </div>
        `).join('');
    }

    if (adminBlogList) {
        adminBlogList.innerHTML = blogs.map((blog, index) => `
            <div class="card" style="padding: 10px;">
                <h4>${blog.title}</h4>
                <button onclick="deleteBlog(${index})" style="color: red; border: none; background: none; cursor: pointer;">Delete</button>
            </div>
        `).join('');
    }

    if (adminMsgList) {
        adminMsgList.innerHTML = '';
        let hasMessages = false;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('hopeRise_msg_')) {
                hasMessages = true;
                const parts = key.split('_');
                const type = parts[2];
                const id = parts[3];
                const messages = JSON.parse(localStorage.getItem(key)) || [];
                messages.forEach((msg, index) => {
                    adminMsgList.innerHTML += `
                        <div class="card" style="padding: 15px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: start; background: white; color: #1e293b;">
                            <div>
                                <small style="color: #64748b; text-transform: uppercase; font-weight: 600;">Source: ${type} (${id})</small>
                                <h4 style="margin: 5px 0; color: #0f172a;">${msg.name}</h4>
                                <p style="font-size: 0.9rem; color: #475569; margin-bottom: 5px;">${msg.text}</p>
                                <small style="color: #94a3b8;">${new Date(msg.date).toLocaleString()}</small>
                            </div>
                            <button onclick="deleteAdminMessage('${key}', ${index})" style="color: #ef4444; border: none; background: none; cursor: pointer; font-weight: 600; padding: 5px;">Delete</button>
                        </div>`;
                });
            }
        }
        if (!hasMessages) adminMsgList.innerHTML = '<p style="color: #64748b;">No community messages yet.</p>';
    }
};

// Admin Login Logic
const loginForm = document.getElementById('admin-login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const u = document.getElementById('username').value;
        const p = document.getElementById('password').value;
        if (u === 'admin' && p === '1234') {
            sessionStorage.setItem('isAdmin', 'true');
            location.reload();
        } else {
            alert('Invalid Credentials');
        }
    });
}

// Add Project Logic
const addProjectForm = document.getElementById('add-project-form');
if (addProjectForm) {
    addProjectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('proj-title').value;
        const description = document.getElementById('proj-desc').value;
        const fullContent = document.getElementById('proj-full').value;
        const image = document.getElementById('image-preview').src;

        const projects = JSON.parse(localStorage.getItem('hopeRise_projects')) || [];
        projects.push({ title, description, fullContent, image });
        localStorage.setItem('hopeRise_projects', JSON.stringify(projects));
        alert('Project Added Successfully!');
        location.reload();
    });
}

// Add Blog Logic
const addBlogForm = document.getElementById('add-blog-form');
if (addBlogForm) {
    addBlogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('blog-title').value;
        const content = document.getElementById('blog-content').value;
        const image = document.getElementById('blog-image-preview').src;
        const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

        const blogs = JSON.parse(localStorage.getItem('hopeRise_blogs')) || [];
        blogs.push({ title, content, image, date });
        localStorage.setItem('hopeRise_blogs', JSON.stringify(blogs));
        alert('Blog Published Successfully!');
        location.reload();
    });
}

// Donate Section
const setAmount = (val) => {
    document.getElementById('donate-amount').value = val;
};

const mpesaForm = document.getElementById('mpesa-form');
if (mpesaForm) {
    mpesaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('payment-status').innerHTML = `<p style="color: var(--primary); margin-top: 10px;"><strong>STK Push Sent!</strong> Check your phone to complete the KES ${document.getElementById('donate-amount').value} donation.</p>`;
    });
}

// Search/Filter Logic
const setupSearch = (inputId, containerId) => {
    const searchInput = document.getElementById(inputId);
    const container = document.getElementById(containerId);

    if (searchInput && container) {
        searchInput.addEventListener('input', (e) => {
            const filter = e.target.value.toLowerCase();
            const cards = container.getElementsByClassName('card');

            Array.from(cards).forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                if (title.includes(filter)) {
                    card.style.display = "";
                    card.classList.add('active'); // Keep reveal state active
                } else {
                    card.style.display = "none";
                }
            });
        });
    }
};

// Back to Top Button Logic
const backToTopBtn = document.getElementById("backToTopBtn");

// When the user scrolls down 200px from the top of the document, show the button
window.onscroll = function() {
    if (backToTopBtn) {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }
};

// When the user clicks on the button, scroll to the top of the document
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Program Management
window.viewProgram = (index) => {
    const projects = JSON.parse(localStorage.getItem('hopeRise_projects')) || [];
    const proj = projects[index];
    if (proj) showModal({ ...proj, content: proj.fullContent || proj.description }, 'program', index);
};

// Modal Management
window.viewBlogPost = (index) => {
    const blogs = JSON.parse(localStorage.getItem('hopeRise_blogs')) || [];
    const blog = blogs[index];
    if (blog) showModal(blog);
};

let currentModalTarget = null;

window.showModal = (data, type, id) => {
    const modal = document.getElementById('blog-modal');
    if (!modal) return;
    currentModalTarget = { type, id };
    
    document.getElementById('modal-image').src = data.image;
    document.getElementById('modal-date').innerText = data.date || '';
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-text').innerHTML = (data.content || '').replace(/\n/g, '<br>');

    loadMessages(type, id);

    modal.style.display = "block";
    document.body.style.overflow = "hidden";
};

function loadMessages(type, id) {
    const list = document.getElementById('modal-messages-list');
    if (!list) return;
    const messages = JSON.parse(localStorage.getItem(`hopeRise_msg_${type}_${id}`)) || [];
    list.innerHTML = messages.map(m => `
        <div class="message-item">
            <strong>${m.name}</strong>
            <p>${m.text}</p>
        </div>
    `).join('') || '<p style="color: #64748b;">No messages yet. Be the first!</p>';
}

const msgForm = document.getElementById('modal-message-form');
if (msgForm) {
    msgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentModalTarget) return;
        
        const name = document.getElementById('msg-name').value;
        const text = document.getElementById('msg-text').value;
        const key = `hopeRise_msg_${currentModalTarget.type}_${currentModalTarget.id}`;
        
        const messages = JSON.parse(localStorage.getItem(key)) || [];
        messages.push({ name, text, date: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(messages));
        
        msgForm.reset();
        loadMessages(currentModalTarget.type, currentModalTarget.id);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('blog-modal');
    const closeBtn = document.querySelector('.close-modal');

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        };
    }
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    };
});

// ScrollSpy Logic
const initScrollSpy = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // 1. Mark current page link as active initially
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) link.classList.add('active');
    });

    // 2. Setup Intersection Observer for sections
    const options = {
        threshold: 0,
        rootMargin: '-50% 0px -50% 0px' // Trigger when section is in the middle of the screen
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    const href = link.getAttribute('href');
                    // Match link if it's an anchor to this ID or a file named after this ID
                    const isMatch = href === `#${id}` || 
                                    href === `${id}.html` || 
                                    (id === 'home' && href === 'index.html');

                    if (isMatch) {
                        navLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                });
            }
        });
    }, options);

    sections.forEach(section => observer.observe(section));
};

// Initialize searches
document.addEventListener('DOMContentLoaded', () => {
    setupSearch('project-search', 'project-container');
    setupSearch('blog-search', 'blog-container');
    initScrollSpy();
});

window.deleteProject = (index) => {
    const projects = JSON.parse(localStorage.getItem('hopeRise_projects'));
    projects.splice(index, 1);
    localStorage.setItem('hopeRise_projects', JSON.stringify(projects));
    location.reload();
};

window.deleteBlog = (index) => {
    const blogs = JSON.parse(localStorage.getItem('hopeRise_blogs'));
    blogs.splice(index, 1);
    localStorage.setItem('hopeRise_blogs', JSON.stringify(blogs));
    location.reload();
};

window.deleteAdminMessage = (key, index) => {
    if (confirm('Are you sure you want to delete this message?')) {
        const messages = JSON.parse(localStorage.getItem(key)) || [];
        messages.splice(index, 1);
        if (messages.length === 0) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(messages));
        loadData(); // Refresh the admin view
    }
};

document.addEventListener('DOMContentLoaded', loadData);