// Animate team section heading and description on scroll
document.addEventListener('DOMContentLoaded', function() {
    var teamHeaderAnimated = false;
    function handleTeamHeaderScroll() {
        var teamHeading = document.querySelector('.heading-team-section');
        var teamDesc = document.querySelector('.descrip-team-section');
        if (!teamHeading || !teamDesc || teamHeaderAnimated) return;
        var rectH = teamHeading.getBoundingClientRect();
        var rectP = teamDesc.getBoundingClientRect();
        if (rectH.top < window.innerHeight - 80 || rectP.top < window.innerHeight - 80) {
            teamHeading.classList.add('visible');
            teamDesc.classList.add('visible');
            teamHeaderAnimated = true;
            window.removeEventListener('scroll', handleTeamHeaderScroll);
        }
    }
    window.addEventListener('scroll', handleTeamHeaderScroll);
    handleTeamHeaderScroll();
});


// Scroll to top on browser reload
window.addEventListener('load', function() {
    setTimeout(function() { 
        window.scrollTo(0, 0);
    }, 10);
});


// Animate subscribe form on scroll
document.addEventListener('DOMContentLoaded', function() {
    var subscribeFormAnimated = false;
    function handleSubscribeFormScroll() {
        var subscribeForm = document.querySelector('.subscribe-section .subscribe-form');
        if (!subscribeForm || subscribeFormAnimated) return;
        var rect = subscribeForm.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            subscribeForm.classList.add('visible');
            subscribeFormAnimated = true;
            window.removeEventListener('scroll', handleSubscribeFormScroll);
        }
    }
    window.addEventListener('scroll', handleSubscribeFormScroll);
    handleSubscribeFormScroll();
});
// Animate subscribe section on scroll
document.addEventListener('DOMContentLoaded', function() {
    var subscribeSectionAnimated = false;
    function handleSubscribeSectionScroll() {
        var subscribeSection = document.querySelector('.subscribe-section');
        if (!subscribeSection || subscribeSectionAnimated) return;
        var rect = subscribeSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            subscribeSection.classList.add('visible');
            subscribeSectionAnimated = true;
            window.removeEventListener('scroll', handleSubscribeSectionScroll);
        }
    }
    window.addEventListener('scroll', handleSubscribeSectionScroll);
    handleSubscribeSectionScroll();
});


// Animate blog section on scroll
document.addEventListener('DOMContentLoaded', function() {
    var blogSectionAnimated = false;
    function handleBlogSectionScroll() {
        var blogSection = document.querySelector('.blog-section');
        if (!blogSection || blogSectionAnimated) return;
        var rect = blogSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            blogSection.classList.add('visible');
            blogSectionAnimated = true;
            window.removeEventListener('scroll', handleBlogSectionScroll);
        }
    }
    window.addEventListener('scroll', handleBlogSectionScroll);
    handleBlogSectionScroll();
});


// Animate CTA button on scroll
document.addEventListener('DOMContentLoaded', function() {
    var ctaBtnAnimated = false;
    function handleCtaBtnScroll() {
        var ctaBtn = document.querySelector('.cta-section .cta-btn');
        if (!ctaBtn || ctaBtnAnimated) return;
        var rect = ctaBtn.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            ctaBtn.classList.add('visible');
            ctaBtnAnimated = true;
            window.removeEventListener('scroll', handleCtaBtnScroll);
        }
    }
    window.addEventListener('scroll', handleCtaBtnScroll);
    handleCtaBtnScroll();
});
// Animate CTA section on scroll
document.addEventListener('DOMContentLoaded', function() {
    var ctaSectionAnimated = false;
    function handleCtaSectionScroll() {
        var ctaSection = document.querySelector('.cta-section');
        if (!ctaSection || ctaSectionAnimated) return;
        var rect = ctaSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            ctaSection.classList.add('visible');
            ctaSectionAnimated = true;
            window.removeEventListener('scroll', handleCtaSectionScroll);
        }
    }
    window.addEventListener('scroll', handleCtaSectionScroll);
    handleCtaSectionScroll();
});


// Animate events grid on scroll
document.addEventListener('DOMContentLoaded', function() {
    var eventsGridAnimated = false;
    function handleEventsGridScroll() {
        var eventsGrid = document.querySelector('.events-section .events-grid');
        if (!eventsGrid || eventsGridAnimated) return;
        var rect = eventsGrid.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            eventsGrid.classList.add('visible');
            eventsGridAnimated = true;
            window.removeEventListener('scroll', handleEventsGridScroll);
        }
    }
    window.addEventListener('scroll', handleEventsGridScroll);
    handleEventsGridScroll();
});
// Animate events header on scroll
document.addEventListener('DOMContentLoaded', function() {
    var eventsHeaderAnimated = false;
    function handleEventsHeaderScroll() {
        var eventsHeader = document.querySelector('.events-section .events-header');
        if (!eventsHeader || eventsHeaderAnimated) return;
        var rect = eventsHeader.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            eventsHeader.classList.add('visible');
            eventsHeaderAnimated = true;
            window.removeEventListener('scroll', handleEventsHeaderScroll);
        }
    }
    window.addEventListener('scroll', handleEventsHeaderScroll);
    handleEventsHeaderScroll();
});


// Animate course cards on scroll
document.addEventListener('DOMContentLoaded', function() {
    var courseCardsAnimated = false;
    function handleCourseCardsScroll() {
        var courseCards = document.querySelectorAll('.courses-cards-section .course-card');
        if (!courseCards.length || courseCardsAnimated) return;
        var anyVisible = false;
        courseCards.forEach(function(card) {
            var rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                card.classList.add('visible');
                anyVisible = true;
            }
        });
        if (anyVisible) {
            courseCardsAnimated = true;
            window.removeEventListener('scroll', handleCourseCardsScroll);
        }
    }
    window.addEventListener('scroll', handleCourseCardsScroll);
    handleCourseCardsScroll();
});
// Animate courses heading on scroll
document.addEventListener('DOMContentLoaded', function() {
    var coursesHeadingAnimated = false;
    function handleCoursesHeadingScroll() {
        var coursesHeading = document.querySelector('.courses-cards-section .courses-heading');
        if (!coursesHeading || coursesHeadingAnimated) return;
        var rect = coursesHeading.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            coursesHeading.classList.add('visible');
            coursesHeadingAnimated = true;
            window.removeEventListener('scroll', handleCoursesHeadingScroll);
        }
    }
    window.addEventListener('scroll', handleCoursesHeadingScroll);
    handleCoursesHeadingScroll();
});


// Animate features container on scroll
document.addEventListener('DOMContentLoaded', function() {
    var featuresContainerAnimated = false;
    function handleFeaturesContainerScroll() {
        var featuresContainer = document.querySelector('.features-section .features-container');
        if (!featuresContainer || featuresContainerAnimated) return;
        var rect = featuresContainer.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            featuresContainer.classList.add('visible');
            featuresContainerAnimated = true;
            window.removeEventListener('scroll', handleFeaturesContainerScroll);
        }
    }
    window.addEventListener('scroll', handleFeaturesContainerScroll);
    handleFeaturesContainerScroll();
});
// Animate feature section header on scroll
document.addEventListener('DOMContentLoaded', function() {
    var sectionHeaderAnimated = false;
    function handleSectionHeaderScroll() {
        var sectionHeader = document.querySelector('.features-section .section-header');
        if (!sectionHeader || sectionHeaderAnimated) return;
        var rect = sectionHeader.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            sectionHeader.classList.add('visible');
            sectionHeaderAnimated = true;
            window.removeEventListener('scroll', handleSectionHeaderScroll);
        }
    }
    window.addEventListener('scroll', handleSectionHeaderScroll);
    handleSectionHeaderScroll();
});


// Animate search form container on scroll
document.addEventListener('DOMContentLoaded', function() {
    var searchFormAnimated = false;
    function handleSearchFormScroll() {
        var searchForm = document.querySelector('.search-form-container');
        if (!searchForm || searchFormAnimated) return;
        var rect = searchForm.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            searchForm.classList.add('visible');
            searchFormAnimated = true;
            window.removeEventListener('scroll', handleSearchFormScroll);
        }
    }
    window.addEventListener('scroll', handleSearchFormScroll);
    // Run once on load
    handleSearchFormScroll();
});


// Stats counter animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    function animateCount(el, end, duration) {
        let start = 0;
        let startTime = null;
        function update(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            let value = Math.floor(progress * end);
            if (el.dataset.percent) {
                value = Math.floor(progress * end) + '%';
            }
            el.textContent = value;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = el.dataset.percent ? end + '%' : end;
            }
        }
        requestAnimationFrame(update);
    }

    let statsAnimated = false;
    function handleScroll() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;
        const rect = statsSection.getBoundingClientRect();
        if (!statsAnimated && rect.top < window.innerHeight && rect.bottom > 0) {
            statsAnimated = true;
            document.querySelectorAll('.stats-card h3').forEach(function(h3) {
                let end = h3.textContent.replace('%','');
                let isPercent = h3.textContent.includes('%');
                h3.dataset.percent = isPercent ? '1' : '';
                animateCount(h3, parseInt(end), 1500);
            });
        }
    }
    window.addEventListener('scroll', handleScroll);
});


// Scroll to top button functionality
document.addEventListener('DOMContentLoaded', function() {
    var scrollBtn = document.querySelector('.scroll-top-btn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Course cards auto sliding functionality
document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.querySelector('.cards-wrapper');
    const cards = document.querySelectorAll('.course-card');
    const cardWidth = cards[0].offsetWidth + 30; // Card width + margin
    const totalCards = cards.length;
    let currentIndex = 0;

    // ✅ Clone all cards for seamless infinite loop
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        wrapper.appendChild(clone);
    });

    // ✅ Slide Function
    function slideCards() {
        currentIndex++;
        wrapper.style.transition = 'transform 1s ease-in-out';
        wrapper.style.transform = `translateX(${-cardWidth * currentIndex}px)`;

        // ✅ Jab original cards slide ho jaye to instantly reset without gap
        if (currentIndex === totalCards) {
            setTimeout(() => {
                wrapper.style.transition = 'none';
                wrapper.style.transform = `translateX(0px)`;
                currentIndex = 0;
            }, 1000); // Transition duration ke barabar
        }
    }

    // ✅ Auto slide har 2s me
    setInterval(slideCards, 2000);
});



// FAQ toggle functionality (basic)
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(function(question) {
        question.addEventListener('click', function() {
            const answer = this.parentElement.querySelector('.faq-answer');
            const icon = this.querySelector('i');
            if (answer) {
                const isVisible = answer.style.display === 'block';
                document.querySelectorAll('.faq-answer').forEach(function(a) {
                    a.style.display = 'none';
                });
                document.querySelectorAll('.faq-question i').forEach(function(i) {
                    i.classList.remove('fa-minus');
                    i.classList.add('fa-plus');
                    i.style.color = '#d90429';
                    i.style.border = '2px solid #d90429';
                });
                if (!isVisible) {
                    answer.style.display = 'block';
                    answer.style.background = 'none';
                    if (icon) {
                        icon.classList.remove('fa-plus');
                        icon.classList.add('fa-minus');
                        icon.style.color = 'black';
                        icon.style.border = '2px solid #111';
                    }
                } else {
                    answer.style.display = 'none';
                    if (icon) {
                        icon.classList.remove('fa-minus');
                        icon.classList.add('fa-plus');
                        icon.style.color = '';
                        icon.style.border = '';
                    }
                }
            }
        });
    });
});
// Animate contact section forms on scroll
// Left to right for send-message-form, right to left for contact-info

document.addEventListener('DOMContentLoaded', function() {
    var contactFormAnimated = false;
    var contactInfoAnimated = false;
    function handleContactScroll() {
        var contactForm = document.querySelector('.send-message-form');
        var contactInfo = document.querySelector('.contact-info');
        if (contactForm && !contactFormAnimated) {
            var rectForm = contactForm.getBoundingClientRect();
            if (rectForm.top < window.innerHeight - 80) {
                contactForm.classList.add('visible');
                contactFormAnimated = true;
            }
        }
        if (contactInfo && !contactInfoAnimated) {
            var rectInfo = contactInfo.getBoundingClientRect();
            if (rectInfo.top < window.innerHeight - 80) {
                contactInfo.classList.add('visible');
                contactInfoAnimated = true;
            }
        }
        if (contactFormAnimated && contactInfoAnimated) {
            window.removeEventListener('scroll', handleContactScroll);
        }
    }
    window.addEventListener('scroll', handleContactScroll);
    handleContactScroll();
});
// Animate team section in features.html on scroll (bottom to top)
document.addEventListener('DOMContentLoaded', function() {
    var teamSectionAnimated = false;
    function handleTeamSectionScroll() {
        var teamSection = document.querySelector('.team-section');
        if (!teamSection || teamSectionAnimated) return;
        var rect = teamSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            teamSection.classList.add('visible');
            teamSectionAnimated = true;
            window.removeEventListener('scroll', handleTeamSectionScroll);
        }
    }
    window.addEventListener('scroll', handleTeamSectionScroll);
    handleTeamSectionScroll();
});
// Animate news heading and news cards in event.html on scroll (bottom to top)
document.addEventListener('DOMContentLoaded', function() {
    var newsHeadingAnimated = false;
    var newsCardsAnimated = false;
    function handleNewsSectionScroll() {
        var newsHeading = document.querySelector('.news-heading');
        var newsCards = document.querySelectorAll('.news-card');
        if (newsHeading && !newsHeadingAnimated) {
            var rectHeading = newsHeading.getBoundingClientRect();
            if (rectHeading.top < window.innerHeight - 80) {
                newsHeading.classList.add('visible');
                newsHeadingAnimated = true;
            }
        }
        if (newsCards.length && !newsCardsAnimated) {
            var allVisible = true;
            newsCards.forEach(function(card) {
                var rectCard = card.getBoundingClientRect();
                if (rectCard.top < window.innerHeight - 80) {
                    card.classList.add('visible');
                } else {
                    allVisible = false;
                }
            });
            if (allVisible) {
                newsCardsAnimated = true;
            }
        }
        if (newsHeadingAnimated && newsCardsAnimated) {
            window.removeEventListener('scroll', handleNewsSectionScroll);
        }
    }
    window.addEventListener('scroll', handleNewsSectionScroll);
    handleNewsSectionScroll();
});
// Animate testimonial cards and FAQ items on scroll in home.html (no horizontal scroll)
document.addEventListener('DOMContentLoaded', function() {
    function handleTestimonialFaqScroll() {
        var testimonialCards = document.querySelectorAll('.testimonial-card');
        var faqItems = document.querySelectorAll('.faq-item');
        testimonialCards.forEach(function(card) {
            var rectCard = card.getBoundingClientRect();
            if (rectCard.top < window.innerHeight - 80) {
                card.classList.add('visible');
            }
        });
        faqItems.forEach(function(item) {
            var rectItem = item.getBoundingClientRect();
            if (rectItem.top < window.innerHeight - 80) {
                item.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', handleTestimonialFaqScroll);
    handleTestimonialFaqScroll();
});


// news card auto sliding functionality
document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.querySelector('.news-container');
    const cards = document.querySelectorAll('.news-card');
    const cardWidth = cards[0].offsetWidth + 50; // Card width + gap
    const visibleCards = 3;
    const totalCards = cards.length;
    let currentIndex = 0;
    let sliding = false;

    // Clone first 3 cards for seamless loop
    for (let i = 0; i < visibleCards; i++) {
        wrapper.appendChild(cards[i].cloneNode(true));
    }
    let maxIndex = totalCards;

    function slideCards() {
        if (sliding) return;
        sliding = true;
        currentIndex++;
        wrapper.style.transition = 'transform 1s ease-in-out';
        wrapper.style.transform = `translateX(${-cardWidth * currentIndex}px)`;
        if (currentIndex === maxIndex) {
            // Instantly reset after transition ends
            wrapper.addEventListener('transitionend', resetSlider, { once: true });
        } else {
            setTimeout(() => { sliding = false; }, 2000);
        }
    }
    function resetSlider() {
        wrapper.style.transition = 'none';
        wrapper.style.transform = `translateX(0)`;
        currentIndex = 0;
        sliding = false;
    }
    setInterval(slideCards, 3000);
});



    // 1. Zaroori elements ko select karen
    const menuBar = document.querySelector('.menu-bar');
    const navLinksContainer = document.querySelector('.navbar-middle');
    const menuIcon = document.querySelector('.menu-bar i');

    // 2. Menu Bar par click event lagaen
    menuBar.addEventListener('click', function(event) {
        // Link ko default action (page reload) se roken
        event.preventDefault(); 

        // 3. 'active' class ko toggle karen
        navLinksContainer.classList.toggle('active');

        // Optional: Icon ko change karen (fa-bars se fa-times/cross)
        if (navLinksContainer.classList.contains('active')) {
            // Agar menu open hai
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times'); 
        } else {
            // Agar menu close hai
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });