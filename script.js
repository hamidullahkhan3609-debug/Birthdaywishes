document.addEventListener("DOMContentLoaded", function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll("nav ul li a").forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Confetti animation function
    function createConfetti() {
        const confettiContainer = document.getElementById("confetti-container");
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    }

    // Start celebration button
    const startCelebrationBtn = document.getElementById("startCelebration");
    if (startCelebrationBtn) {
        startCelebrationBtn.addEventListener("click", function() {
            createConfetti();
            this.textContent = "🎉 Celebration Started! 🎉";
            this.style.background = "linear-gradient(45deg, #f9ca24, #f0932b)";
            
            // Reset button after 3 seconds
            setTimeout(() => {
                this.textContent = "Start the Celebration! 🎊";
                this.style.background = "linear-gradient(45deg, #ff6b6b, #4ecdc4)";
            }, 3000);
        });
    }

    // Interactive birthday cake - blow out candles
    const blowOutCandlesBtn = document.getElementById("blowOutCandles");
    const wishMessage = document.getElementById("wishMessage");
    
    if (blowOutCandlesBtn) {
        blowOutCandlesBtn.addEventListener("click", function() {
            const flames = document.querySelectorAll(".flame");
            const candles = document.querySelectorAll(".candle");
            
            // Animate flames disappearing
            flames.forEach((flame, index) => {
                setTimeout(() => {
                    flame.style.opacity = "0";
                    flame.style.transform = "scale(0)";
                }, index * 200);
            });
            
            // Show wish message
            setTimeout(() => {
                if (wishMessage) {
                    wishMessage.classList.remove("hidden");
                    createConfetti(); // Trigger confetti when wish is made
                }
                
                // Change button text
                this.textContent = "🌟 Wish Made! 🌟";
                this.style.background = "linear-gradient(45deg, #f9ca24, #f0932b)";
                this.disabled = true;
                
                // Re-light candles after 5 seconds
                setTimeout(() => {
                    flames.forEach(flame => {
                        flame.style.opacity = "1";
                        flame.style.transform = "scale(1)";
                    });
                    
                    if (wishMessage) {
                        wishMessage.classList.add("hidden");
                    }
                    
                    this.textContent = "🌬️ Blow Out the Candles!";
                    this.style.background = "linear-gradient(45deg, #ff6b6b, #4ecdc4)";
                    this.disabled = false;
                }, 5000);
                
            }, 1000);
        });
    }

    // Music player functionality (simulated)
    const playMusicBtn = document.getElementById("playMusic");
    const stopMusicBtn = document.getElementById("stopMusic");
    const musicNote = document.querySelector(".music-note");
    let musicPlaying = false;
    
    if (playMusicBtn) {
        playMusicBtn.addEventListener("click", function() {
            if (!musicPlaying) {
                musicPlaying = true;
                this.textContent = "🎵 Music Playing...";
                this.style.background = "linear-gradient(45deg, #f9ca24, #f0932b)";
                
                // Animate music notes
                if (musicNote) {
                    musicNote.style.animation = "dance 0.5s ease-in-out infinite";
                    musicNote.style.color = "#ff6b6b";
                }
                
                // Simulate music with a simple alert (in real implementation, you'd use Web Audio API)
                console.log("🎵 Happy Birthday song is playing! 🎵");
            }
        });
    }
    
    if (stopMusicBtn) {
        stopMusicBtn.addEventListener("click", function() {
            if (musicPlaying) {
                musicPlaying = false;
                
                if (playMusicBtn) {
                    playMusicBtn.textContent = "🎵 Play Birthday Song";
                    playMusicBtn.style.background = "linear-gradient(45deg, #667eea, #764ba2)";
                }
                
                // Stop music note animation
                if (musicNote) {
                    musicNote.style.animation = "dance 2s ease-in-out infinite";
                    musicNote.style.color = "#333";
                }
                
                console.log("🔇 Music stopped");
            }
        });
    }    // Dynamic content loading for photo gallery
    function loadPhotoGallery() {
        const photoGallery = document.querySelector(".photo-gallery");
        if (photoGallery) {
            const photos = [
                { src: "/home/ubuntu/upload/1000157123.jpg", alt: "Happy Memory" }
            ];
            
            photoGallery.innerHTML = photos.map(photo => `
                <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
            `).join(
            );
        }
    }/ Add hover effects to sections
    function addHoverEffects() {
        const sections = document.querySelectorAll("section");
        sections.forEach(section => {
            section.addEventListener("mouseenter", function() {
                this.style.transform = "translateY(-5px)";
                this.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.15)";
            });
            
            section.addEventListener("mouseleave", function() {
                this.style.transform = "translateY(0)";
                this.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.1)";
            });
        });
    }

    // Initialize dynamic content

    loadPhotoGallery();
    addHoverEffects();

    // Add some initial confetti on page load
    setTimeout(() => {
        createConfetti();
    }, 1000);

    // Add birthday message typing effect
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Apply typing effect to hero title
    const heroTitle = document.querySelector(".hero-title");
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 100);
        }, 500);
    }

    // Add click effect to wish cards
    document.addEventListener("click", function(e) {
        if (e.target.closest(".wish-card")) {
            const card = e.target.closest(".wish-card");
            card.style.transform = "scale(1.05)";
            card.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.2)";
            
            setTimeout(() => {
                card.style.transform = "translateY(-5px)";
                card.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
            }, 200);
        }
    });

    // Add parallax effect to balloons
    window.addEventListener("scroll", function() {
        const scrolled = window.pageYOffset;
        const balloons = document.querySelectorAll(".balloon");
        
        balloons.forEach((balloon, index) => {
            const speed = 0.5 + (index * 0.1);
            balloon.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    console.log("🎉 Birthday website loaded successfully! 🎂");
});

