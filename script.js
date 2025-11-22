// Quiz functionality
class PersonalizationQuiz {
    constructor() {
        this.currentQuestion = 1;
        this.totalQuestions = 5;
        this.answers = {};
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateProgress();
    }

    bindEvents() {
        // Quiz option clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quiz-option')) {
                this.selectOption(e.target);
            }
        });

        // Quiz CTA buttons
        document.querySelectorAll('.quiz-cta, .quiz-link').forEach(button => {
            button.addEventListener('click', () => {
                this.resetQuiz();
            });
        });
    }

    selectOption(option) {
        const question = option.closest('.quiz-question');
        const questionNumber = parseInt(question.dataset.question);
        const value = option.dataset.value;

        // Remove previous selection
        question.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Add selection to clicked option
        option.classList.add('selected');

        // Store answer
        this.answers[questionNumber] = value;

        // Move to next question after a short delay
        setTimeout(() => {
            this.nextQuestion();
        }, 500);
    }

    nextQuestion() {
        if (this.currentQuestion < this.totalQuestions) {
            // Hide current question
            document.querySelector(`.quiz-question[data-question="${this.currentQuestion}"]`).classList.remove('active');
            
            // Show next question
            this.currentQuestion++;
            document.querySelector(`.quiz-question[data-question="${this.currentQuestion}"]`).classList.add('active');
            
            // Update progress
            this.updateProgress();
        } else {
            // Show results
            this.showResults();
        }
    }

    updateProgress() {
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress-text');
        const percentage = (this.currentQuestion / this.totalQuestions) * 100;
        
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `Question ${this.currentQuestion} of ${this.totalQuestions}`;
    }

    showResults() {
        // Hide current question
        document.querySelector(`.quiz-question[data-question="${this.currentQuestion}"]`).classList.remove('active');
        
        // Show results
        document.querySelector('.quiz-results').style.display = 'block';
        
        // Update progress to 100%
        document.querySelector('.progress-bar').style.width = '100%';
        document.querySelector('.progress-text').textContent = 'Complete!';
        
        // Generate personalized recommendations based on answers
        this.generateRecommendations();
    }

    generateRecommendations() {
        const recommendations = this.getRecommendations();
        const vitaminsList = document.querySelector('.recommended-vitamins');
        
        // Clear existing recommendations
        vitaminsList.innerHTML = '';
        
        // Add new recommendations
        recommendations.forEach(vitamin => {
            const li = document.createElement('li');
            li.textContent = vitamin;
            vitaminsList.appendChild(li);
        });
    }

    getRecommendations() {
        const recommendations = [];
        
        // Base recommendations
        recommendations.push('Vitamin D3 - For immune support');
        recommendations.push('Omega-3 - For heart health');
        
        // Personalized based on answers
        if (this.answers[1] === 'energy') {
            recommendations.push('B-Complex - For sustained energy');
            recommendations.push('Iron - For energy metabolism');
        } else if (this.answers[1] === 'sleep') {
            recommendations.push('Magnesium - For better sleep');
            recommendations.push('Melatonin - For sleep regulation');
        } else if (this.answers[1] === 'immunity') {
            recommendations.push('Vitamin C - For immune support');
            recommendations.push('Zinc - For immune function');
        } else {
            recommendations.push('Multivitamin - For overall wellness');
        }
        
        // Age-based recommendations
        if (this.answers[5] === '50+') {
            recommendations.push('Calcium - For bone health');
        }
        
        // Exercise-based recommendations
        if (this.answers[3] === 'daily') {
            recommendations.push('Protein Powder - For muscle recovery');
        }
        
        return recommendations.slice(0, 4); // Limit to 4 recommendations
    }

    resetQuiz() {
        this.currentQuestion = 1;
        this.answers = {};
        
        // Hide all questions and results
        document.querySelectorAll('.quiz-question').forEach(q => {
            q.classList.remove('active');
        });
        document.querySelector('.quiz-results').style.display = 'none';
        
        // Show first question
        document.querySelector('.quiz-question[data-question="1"]').classList.add('active');
        
        // Reset progress
        this.updateProgress();
        
        // Clear all selections
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.classList.remove('selected');
        });
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize quiz
    new PersonalizationQuiz();
    
    // Smooth scrolling for anchor links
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
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'white';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Animate elements on scroll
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
    
    // Observe elements for animation
    document.querySelectorAll('.step, .testimonial, .pricing-card, .ingredient-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add hover effects to vitamin packs
    document.querySelectorAll('.pack').forEach(pack => {
        pack.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(0deg)';
        });
        
        pack.addEventListener('mouseleave', function() {
            const rotation = this.classList.contains('pack-1') ? '-10deg' : 
                           this.classList.contains('pack-2') ? '5deg' : '-5deg';
            this.style.transform = `scale(1) rotate(${rotation})`;
        });
    });
    
    // Add click handlers for pricing buttons
    document.querySelectorAll('.pricing-card .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Show quiz modal when pricing button is clicked
            const quizModal = new bootstrap.Modal(document.getElementById('quizModal'));
            quizModal.show();
        });
    });
    
    // Add form validation for quiz (if needed in future)
    function validateQuiz() {
        // This can be expanded for more complex validation
        return Object.keys(this.answers).length === this.totalQuestions;
    }
    
    // Add loading states for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('btn-primary') && !this.closest('.modal')) {
                const originalText = this.textContent;
                this.textContent = 'Loading...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // Add typing effect to hero title (optional enhancement)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }
});
