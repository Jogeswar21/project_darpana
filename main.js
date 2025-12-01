// Project Darpana - Main JavaScript
// Interactive functionality for the AI-powered scientific notebook

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeDemo();
    initializeMathSymbols();
    
    console.log('Project Darpana initialized successfully');
});

// Animation System
function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Feature card hover animations
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card.querySelector('.feature-icon'),
                scale: 1.1,
                rotate: '5deg',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card.querySelector('.feature-icon'),
                scale: 1,
                rotate: '0deg',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Button hover effects
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            anime({
                targets: btn,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            anime({
                targets: btn,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Navigation System
function initializeNavigation() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Update active navigation state
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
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
    
    // Language toggle functionality
    document.querySelectorAll('.btn-secondary').forEach(btn => {
        if (btn.textContent.includes('हिन्दी') || btn.textContent.includes('ଓଡ଼ିଆ')) {
            btn.addEventListener('click', () => {
                showLanguageComingSoon(btn.textContent.trim());
            });
        }
    });
}

// Demo System
function initializeDemo() {
    const equationInput = document.getElementById('equationInput');
    const equationOutput = document.getElementById('equationOutput');
    
    if (equationInput && equationOutput) {
        // Add input event listener for real-time processing
        equationInput.addEventListener('input', processEquation);
    }
}

// Mathematical Equation Processing
function processEquation() {
    const input = document.getElementById('equationInput');
    const output = document.getElementById('equationOutput');
    
    if (!input || !output) return;
    
    const equation = input.value.trim();
    
    if (!equation) {
        output.innerHTML = '<span class="text-white-muted">Enter an equation to see AI analysis...</span>';
        return;
    }
    
    // Show processing state
    output.innerHTML = '<span class="text-yellow-electric">Analyzing equation...</span>';
    
    // Simulate AI processing with realistic delay
    setTimeout(() => {
        const analysis = analyzeEquation(equation);
        displayAnalysis(analysis, output);
    }, 800);
}

// Intelligent Equation Analysis
function analyzeEquation(equation) {
    const analyses = {
        integral: {
            pattern: /∫|int|integral/i,
            type: 'Integral Calculus',
            description: 'Integration of mathematical functions',
            steps: ['Identify the function', 'Apply integration rules', 'Add constant of integration'],
            difficulty: 'Advanced'
        },
        summation: {
            pattern: /∑|sum|sigma/i,
            type: 'Series & Summation',
            description: 'Summation of infinite or finite series',
            steps: ['Identify the series type', 'Apply summation formulas', 'Evaluate convergence'],
            difficulty: 'Advanced'
        },
        derivative: {
            pattern: /d\w\/d\w|∂|partial|derivative/i,
            type: 'Differential Calculus',
            description: 'Rate of change and slopes of curves',
            steps: ['Identify variables', 'Apply differentiation rules', 'Simplify the result'],
            difficulty: 'Intermediate'
        },
        physics: {
            pattern: /E=mc²|F=ma|GMm|r²|hν|ℏ/i,
            type: 'Physics Equation',
            description: 'Fundamental physics relationship',
            steps: ['Identify physical quantities', 'Check units consistency', 'Verify physical meaning'],
            difficulty: 'Intermediate'
        },
        algebra: {
            pattern: /[a-zA-Z]=|solve|x\+|y\+|z\+/i,
            type: 'Algebraic Equation',
            description: 'Mathematical relationship between variables',
            steps: ['Identify equation type', 'Isolate variables', 'Solve for unknowns'],
            difficulty: 'Beginner'
        }
    };
    
    // Find matching analysis
    for (const [key, analysis] of Object.entries(analyses)) {
        if (analysis.pattern.test(equation)) {
            return {
                ...analysis,
                original: equation,
                confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
                timestamp: new Date().toISOString()
            };
        }
    }
    
    // Default analysis for unrecognized equations
    return {
        type: 'Mathematical Expression',
        description: 'General mathematical notation',
        steps: ['Parse mathematical symbols', 'Identify structure', 'Validate syntax'],
        difficulty: 'Unknown',
        original: equation,
        confidence: Math.random() * 0.4 + 0.5, // 50-90% confidence
        timestamp: new Date().toISOString()
    };
}

// Display Analysis Results
function displayAnalysis(analysis, container) {
    const confidenceColor = analysis.confidence > 0.8 ? 'text-green-matrix' : 'text-yellow-electric';
    const confidenceText = Math.round(analysis.confidence * 100);
    
    container.innerHTML = `
        <div class="analysis-result">
            <div class="flex items-center justify-between mb-3">
                <span class="text-yellow-electric font-semibold">${analysis.type}</span>
                <span class="${confidenceColor} text-sm">${confidenceText}% confidence</span>
            </div>
            <div class="text-white-warm mb-3">${analysis.description}</div>
            <div class="text-sm text-white-muted">
                <strong>Analysis Steps:</strong>
                <ul class="list-disc list-inside mt-1 space-y-1">
                    ${analysis.steps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            </div>
            <div class="mt-3 text-xs text-white-muted opacity-75">
                Difficulty: ${analysis.difficulty} • Processed: ${new Date().toLocaleTimeString()}
            </div>
        </div>
    `;
    
    // Add glow effect for high confidence
    if (analysis.confidence > 0.8) {
        container.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.3)';
        setTimeout(() => {
            container.style.boxShadow = '';
        }, 2000);
    }
}

// Insert Example Equations
function insertExample(equation) {
    const input = document.getElementById('equationInput');
    if (input) {
        input.value = equation;
        processEquation();
        
        // Add typing animation
        anime({
            targets: input,
            scale: [1, 1.02, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
}

// Mathematical Symbols Animation
function initializeMathSymbols() {
    const symbols = ['∫', '∑', '∂', '∇', '∞', 'π', 'θ', 'ω', 'λ', '√', '≤', '≥', '≠', '≈', '±', '∈', '∀', '∃', '¬', '∧', '∨'];
    
    // Create floating symbols periodically
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            createFloatingSymbol(symbols[Math.floor(Math.random() * symbols.length)]);
        }
    }, 2000);
}

function createFloatingSymbol(symbol) {
    const element = document.createElement('div');
    element.className = 'math-symbol';
    element.textContent = symbol;
    element.style.left = Math.random() * 100 + '%';
    element.style.animationDuration = (Math.random() * 10 + 10) + 's';
    
    document.body.appendChild(element);
    
    // Remove element after animation
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 20000);
}

// Utility Functions
function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function showDemo() {
    const demoSection = document.getElementById('demo');
    if (demoSection) {
        demoSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Highlight the demo input
        setTimeout(() => {
            const input = document.getElementById('equationInput');
            if (input) {
                input.focus();
                input.style.borderColor = 'var(--yellow-electric)';
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 2000);
            }
        }, 1000);
    }
}

function showLanguageComingSoon(language) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-yellow-electric text-navy-deep px-6 py-3 rounded-lg font-semibold z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = `${language} support coming soon!`;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(full)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Advanced Interactions
function initializeAdvancedFeatures() {
    // Particle system for background
    initializeParticleSystem();
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    window.location.href = 'dristi.html';
                    break;
                case '2':
                    e.preventDefault();
                    window.location.href = 'siddhanta.html';
                    break;
                case '3':
                    e.preventDefault();
                    window.location.href = 'samvad.html';
                    break;
            }
        }
    });
}

function initializeParticleSystem() {
    // Simple particle system using canvas
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.3';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const particles = [];
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 217, 61, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

// Initialize advanced features after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeAdvancedFeatures, 1000);
});

// Export functions for global access
window.scrollToFeatures = scrollToFeatures;
window.showDemo = showDemo;
window.insertExample = insertExample;
window.processEquation = processEquation;

console.log('Project Darpana - AI Logic Engine for Science Students');
console.log('Built with ❤️ for Indian scientific community');