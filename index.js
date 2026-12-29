// --- CONFIGURATION ---
const HARDCODED_SERVER_ID = 1; 

// --- DEALER DATA ---
const dealerData = {
    'Luxury Motors': {
        description: 'Luxury Motors partners with Mobile Demon for all pre-sale inventory preparation, specializing in exotic and high-end vehicle detailing, paint correction, and long-term ceramic coatings. Our reliable, on-site service ensures their vehicles meet elite showroom standards.',
        website: 'https://www.luxurymotors.com',
        services: ['Exotic Car Detailing', 'Multi-Stage Paint Correction', 'Long-Term Ceramic Coatings', 'Interior Restoration & Sanitization'],
        contact: 'John Doe, General Manager | (555) 123-4567 | gm@luxurymotors.com'
    },
    'Prestige Autos': {
        description: 'Prestige Autos relies on us for efficient, high-volume detailing of their used vehicle inventory. We maintain a weekly schedule for rapid turnarounds, ensuring every car is clean, sanitized, and ready for the lot with minimal downtime. We handle up to 30 vehicles per month for this partner.',
        website: 'https://www.prestigeautos.net',
        services: ['High-Volume Full Details', 'Express Interior Cleans', 'Lot Maintenance Washes', 'Headlight Restoration'],
        contact: 'Jane Smith, Inventory Manager | (555) 987-6543 | inventory@prestigeautos.net'
    },
};

// --- CORE UI LOGIC ---

function updateHeaderOnScroll() {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
}

// --- Mobile Menu Logic ---
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger-icon');
    const close = document.getElementById('close-icon');

    if (menu.classList.contains('active')) {
        // Close menu
        menu.classList.remove('active');
        hamburger.classList.remove('hidden');
        close.classList.add('hidden');
        document.body.style.overflowY = 'auto'; // Re-enable scrolling
    } else {
        // Open menu
        menu.classList.add('active');
        hamburger.classList.add('hidden');
        close.classList.remove('hidden');
        document.body.style.overflowY = 'hidden'; // Prevent scrolling when menu is open
    }
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu.classList.contains('active')) {
        toggleMobileMenu();
    }
}


// Function to show dealer specific information (Simulated Page Navigation)
function showDealerInfo(dealerName) {
    const dealer = dealerData[dealerName];
    const contentDiv = document.getElementById('dealer-info-content');
    const mainContent = document.getElementById('main-content');
    const dealerView = document.getElementById('dealer-info-view');

    if (!dealer) {
        contentDiv.innerHTML = `<h2 class="text-4xl font-bold text-red-600">Error: Dealer Not Found</h2><p class="mt-4 text-gray-500">Please contact Mobile Demon support for assistance.</p>`;
    } else {
        // Generate Services List HTML
        const servicesHtml = dealer.services.map(s => `
            <li class="flex items-start text-lg text-gray-700">
                <svg class="h-6 w-6 mr-3 text-primary-accent flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> 
                ${s}
            </li>
        `).join('');

        // Construct the dynamic HTML content
        contentDiv.innerHTML = `
            <div class="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-8 border-b border-gray-200 pb-6">
                <img src="https://placehold.co/150x60/ffffff/1e3a8a?text=${dealerName.replace(/ /g, '+')}" 
                     alt="${dealerName} Logo" 
                     class="w-32 h-14 object-contain rounded-lg border border-gray-300 p-1 opacity-80"
                     onerror="this.onerror=null;this.src='https://placehold.co/150x60/ffffff/1f2937?text=Logo';">
                <h1 class="text-4xl md:text-5xl font-black text-gray-900 leading-tight">${dealerName} Partnership Details</h1>
            </div>

            <p class="text-2xl font-light text-gray-700 mb-10 leading-relaxed">${dealer.description}</p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                <!-- Partnership Details -->
                <div>
                    <h3 class="text-3xl font-black text-primary-accent mb-5 border-b-2 border-primary-accent/50 inline-block pb-1">Core Services Provided</h3>
                    <ul class="list-none space-y-4">
                        ${servicesHtml}
                    </ul>
                </div>

                <!-- Contact and External Link -->
                <div class="bg-gray-50 p-6 rounded-2xl shadow-inner border border-gray-200">
                    <h3 class="text-3xl font-black text-primary-accent mb-5">Contact & Information</h3>

                    <p class="text-gray-700 mb-4 font-medium">
                        <span class="block text-sm text-gray-500">Primary Partner Contact:</span>
                        ${dealer.contact}
                    </p>

                    <a href="${dealer.website}" target="_blank" class="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-lg font-bold rounded-full shadow-lg text-white bg-green-600 hover:bg-green-700 transition duration-150 ease-in-out transform hover:scale-[1.02]">
                        Visit ${dealerName} Website
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </a>

                    <p class="mt-6 text-sm text-gray-500 italic">
                        *Note: This link will open the partner's official website in a new tab.
                    </p>
                </div>
            </div>
        `;
    }

    // Hide main content and show dealer view
    mainContent.classList.add('hidden');
    dealerView.classList.remove('hidden');
    dealerView.classList.add('view-transition'); // Apply animation
    document.getElementById('main-header').classList.add('hidden'); // Hide fixed header for "page" view
    window.scrollTo(0, 0); // Scroll to top for the new "page"
}

// Function to hide dealer specific information and show main content
function goBackToMain() {
    const mainContent = document.getElementById('main-content');
    const dealerView = document.getElementById('dealer-info-view');

    dealerView.classList.remove('view-transition'); // Remove animation class before hiding
    dealerView.classList.add('hidden');
    mainContent.classList.remove('hidden');
    document.getElementById('main-header').classList.remove('hidden'); // Show fixed header again
    window.scrollTo(0, 0); // Scroll to top of main page
}

// Testimonial Slider Functionality
function startTestimonialSlider() {
    const slider = document.getElementById('testimonial-slider');
    const dotsContainer = document.getElementById('testimonial-dots');
    const prevButton = document.getElementById('prev-testimonial');
    const nextButton = document.getElementById('next-testimonial');

    if (!slider || !dotsContainer || !prevButton || !nextButton) return;

    const cards = slider.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let slideInterval;

    if (cards.length <= 1) {
        // No need for slider/dots/arrows if only one testimonial
        prevButton.classList.add('hidden');
        nextButton.classList.add('hidden');
        return;
    }

    // --- UTILITY FUNCTIONS ---

    function updateArrowVisibility() {
        // Hide/show arrows based on current index
        prevButton.style.display = (currentIndex === 0) ? 'none' : 'block';
        nextButton.style.display = (currentIndex === cards.length - 1) ? 'none' : 'block';
        // Also hide on mobile (md:block in CSS means hidden below md breakpoint)
        if (window.innerWidth < 768) {
            prevButton.style.display = 'none';
            nextButton.style.display = 'none';
        }
    }

    function updateDots() {
        dotsContainer.innerHTML = ''; // Clear existing dots
        cards.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => {
                goToCard(index);
                resetInterval();
            });
            dotsContainer.appendChild(dot);
        });
        updateArrowVisibility();
    }

    function goToCard(index) {
        if (index < 0 || index >= cards.length) return;
        currentIndex = index;
        const scrollPosition = cards[0].offsetWidth * currentIndex;

        slider.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
        updateDots();
    }

    function showNextCard() {
        const newIndex = (currentIndex + 1) % cards.length;
        goToCard(newIndex);
    }

    function showPrevCard() {
        const newIndex = (currentIndex - 1 + cards.length) % cards.length;
        goToCard(newIndex);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        // Only autoplay if there's more than one card
        if (cards.length > 1) {
            slideInterval = setInterval(() => {
                // Use a non-looping next logic for the auto-advance
                const nextIndex = (currentIndex + 1 < cards.length) ? currentIndex + 1 : 0;
                goToCard(nextIndex);
            }, 6000); // 6 second autoplay
        }
    }

    // --- EVENT LISTENERS ---
    prevButton.addEventListener('click', () => {
        const newIndex = currentIndex - 1;
        goToCard(newIndex);
        resetInterval();
    });

    nextButton.addEventListener('click', () => {
        const newIndex = currentIndex + 1;
        goToCard(newIndex);
        resetInterval();
    });

    // Handle manual scrolling to update dots and arrows
    let scrollTimeout;
    slider.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Calculate the card closest to the start of the scroll view
            const cardWidth = cards[0].offsetWidth;
            const newIndex = Math.round(slider.scrollLeft / cardWidth);

            if (newIndex !== currentIndex) {
                currentIndex = newIndex;
                updateDots();
                resetInterval(); // User interaction resets the timer
            }
        }, 150); // Debounce
    });

    window.addEventListener('resize', () => {
        // Re-calculate positions and update arrow visibility on resize
        goToCard(currentIndex); // Scrolls to the current card correctly on new size
        updateArrowVisibility();
    });

    // Initial setup
    updateDots();
    resetInterval(); // Start the carousel
    updateArrowVisibility();
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Display the Server ID using the hardcoded constant
    const serverIdDisplay = document.getElementById('server-id-display');
    if (serverIdDisplay) {
        serverIdDisplay.textContent = `SERVER ${HARDCODED_SERVER_ID}`;
    }

    // Setup Event Listeners
    document.getElementById('menu-toggle').addEventListener('click', toggleMobileMenu);
    window.addEventListener('scroll', updateHeaderOnScroll);

    startTestimonialSlider();
});
