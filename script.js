// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Navegación suave
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
            
            // Cerrar menú móvil si está abierto
            const navList = document.querySelector('.nav-list');
            const hamburger = document.querySelector('.hamburger');
            
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // Menú hamburguesa
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
    });
    
    // Cambiar header al hacer scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Cargar videos dinámicamente
    const videoContainer = document.getElementById('video-container');
    
    // Datos de ejemplo (reemplaza con tus videos reales)
    const videos = [
        {
            id: 1,
            title: 'Introducción a Photoshop para principiantes',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '15K',
            date: 'Hace 1 semana',
            category: 'diseno'
        },
        {
            id: 2,
            title: 'Cómo crear un sitio web con HTML y CSS',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '25K',
            date: 'Hace 2 semanas',
            category: 'programacion'
        },
        {
            id: 3,
            title: 'Introducción a Machine Learning con Python',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '10K',
            date: 'Hace 3 semanas',
            category: 'ia'
        },
        {
            id: 4,
            title: '10 consejos para mejorar tu productividad',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '8K',
            date: 'Hace 1 mes',
            category: 'tips'
        },
        {
            id: 5,
            title: 'Diseño de logos profesionales en Illustrator',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '12K',
            date: 'Hace 1 mes',
            category: 'diseno'
        },
        {
            id: 6,
            title: 'JavaScript moderno: ES6+ features',
            thumbnail: 'https://via.placeholder.com/300x180',
            views: '18K',
            date: 'Hace 2 meses',
            category: 'programacion'
        }
    ];
    
    // Función para renderizar videos
    function renderVideos(videosToRender) {
        videoContainer.innerHTML = '';
        
        videosToRender.forEach(video => {
            const videoCard = document.createElement('div');
            videoCard.className = 'video-card';
            videoCard.dataset.category = video.category;
            
            videoCard.innerHTML = `
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <div class="play-icon">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="video-info">
                    <h3 class="video-title">${video.title}</h3>
                    <div class="video-meta">
                        <span>${video.views} vistas</span>
                        <span>${video.date}</span>
                    </div>
                </div>
            `;
            
            videoContainer.appendChild(videoCard);
        });
    }
    
    // Renderizar todos los videos al cargar
    renderVideos(videos);
    
    // Filtrado por categorías
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Remover clase activa de todas las tarjetas
            categoryCards.forEach(c => c.classList.remove('active'));
            
            // Agregar clase activa a la tarjeta clickeada
            this.classList.add('active');
            
            if (category === 'all') {
                renderVideos(videos);
            } else {
                const filteredVideos = videos.filter(video => video.category === category);
                renderVideos(filteredVideos);
            }
            
            // Scroll a la sección de videos
            document.querySelector('#videos').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Efecto de máquina de escribir para el título
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typingEffect = setInterval(() => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typingEffect);
        }
    }, 100);
    
    // Animación de elementos al hacer scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.video-card, .category-card, .about-content, .about-image, .contact-form');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Establecer propiedades iniciales para la animación
    const animatedElements = document.querySelectorAll('.video-card, .category-card, .about-content, .about-image, .contact-form');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar una vez al cargar
    
    // Efecto hover para botones
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const x = e.pageX - this.offsetLeft;
            const y = e.pageY - this.offsetTop;
            
            const ripples = document.createElement('span');
            ripples.classList.add('ripple');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });
});

// particles.js (crea un archivo separado o añade al final de script.js)
document.addEventListener('DOMContentLoaded', function() {
    const hero = document.querySelector('.hero');
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    hero.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    
    const particles = [];
    const colors = ['rgba(108, 92, 231, 0.8)', 'rgba(162, 155, 254, 0.8)', 'rgba(253, 121, 168, 0.8)'];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) {
                this.speedX = -this.speedX;
            }
            
            if (this.y < 0 || this.y > canvas.height) {
                this.speedY = -this.speedY;
            }
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function init() {
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
    
    window.addEventListener('resize', function() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    });
});

