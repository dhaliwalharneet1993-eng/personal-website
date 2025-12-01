// ===== SMOOTH SCROLLING FOR NAVIGATION LINKS =====
// This makes the page scroll smoothly when clicking navigation links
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

// ===== NAVBAR BACKGROUND ON SCROLL =====
// Changes navbar appearance when scrolling down
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// ===== SCROLL REVEAL ANIMATION =====
// Elements fade in as you scroll to them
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

// Apply animation to all major sections
document.querySelectorAll('.skill-card, .project-card, .about-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== DYNAMIC YEAR IN FOOTER =====
// Automatically updates the copyright year
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = footerYear.textContent.replace('2024', currentYear);
}

// ===== ACTIVE NAVIGATION HIGHLIGHT =====
// Highlights the current section in the navigation menu
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary-color)';
        }
    });
});

// ===== TOGGLE WORK EXPERIENCE DETAILS =====
// Click to expand/collapse work experience bullet points
function toggleWorkDetails(clickedCard) {
    // Get all work cards
    const allCards = document.querySelectorAll('.work-card');

    // Check if clicked card is currently expanded
    const wasExpanded = clickedCard.classList.contains('expanded');

    // Close ALL cards
    allCards.forEach(card => {
        card.classList.remove('expanded');
        const details = card.querySelector('.work-details');
        if (details) {
            details.style.maxHeight = '0';
        }
    });

    // If the clicked card was closed, open it
    if (!wasExpanded) {
        const details = clickedCard.querySelector('.work-details');
        if (details) {
            clickedCard.classList.add('expanded');
            details.style.maxHeight = details.scrollHeight + 'px';
        }
    }
}

// ===== TRAVEL MAP INITIALIZATION =====
// Initialize the interactive travel map with Leaflet.js
let travelMap = null;

function initializeTravelMap() {
    const mapContainer = document.getElementById('travel-map');
    if (!mapContainer) return;

    // Initialize map - bounds will be set after loading data
    travelMap = L.map('travel-map', {
        minZoom: 2,
        maxZoom: 18,
        worldCopyJump: true
    });

    // Use CartoDB Positron for a cleaner, neutral look that matches the site
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(travelMap);

    // Load and display travel data
    loadTravelData();
}

async function loadTravelData() {
    try {
        // Add cache buster to force reload
        const cacheBuster = new Date().getTime();
        const response = await fetch(`travel_map_data.json?v=${cacheBuster}`);
        const data = await response.json();

        console.log(`Loading ${data.clusters} locations with ${data.total_photos} photos`);

        // Create custom location pin icon (Google Maps style) with site colors
        const locationIcon = L.divIcon({
            className: 'custom-pin-marker',
            html: `
                <div class="location-pin">
                    <svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 0C8.373 0 3 5.373 3 12c0 9 12 28 12 28s12-19 12-28c0-6.627-5.373-12-12-12z"
                              fill="#7a7461" stroke="white" stroke-width="2"/>
                        <circle cx="15" cy="12" r="5" fill="white"/>
                    </svg>
                </div>
            `,
            iconSize: [30, 40],
            iconAnchor: [15, 40],
            popupAnchor: [0, -40]
        });

        // Track all marker positions to fit bounds
        const markerPositions = [];

        // Add markers for each location
        data.cluster_data.forEach(location => {
            markerPositions.push([location.lat, location.lon]);
            // Create marker with location pin
            const marker = L.marker([location.lat, location.lon], {
                icon: locationIcon,
                title: `${location.count} photo${location.count !== 1 ? 's' : ''}`
            }).addTo(travelMap);

            // Use pre-loaded place name or fallback
            const placeName = location.place_name || 'Unknown Location';

            // Create permanent label above the marker
            const label = L.tooltip({
                permanent: true,
                direction: 'top',
                className: 'location-label',
                offset: [0, -45]
            }).setContent(placeName);

            marker.bindTooltip(label);

            // Create popup for click
            const photoCount = location.count;
            let popupContent = `
                <div class="map-popup">
                    <div class="popup-header">
                        <strong>${placeName}</strong>
                    </div>
                    <div class="popup-info">
                        ${photoCount} photo${photoCount !== 1 ? 's' : ''} from this location
                    </div>
                </div>
            `;

            marker.bindPopup(popupContent, {
                maxWidth: 250,
                className: 'travel-popup'
            });
        });

        // Fit map bounds to show all markers
        if (markerPositions.length > 0) {
            const bounds = L.latLngBounds(markerPositions);
            travelMap.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 4
            });
        }

        // Update stats
        const statsEl = document.getElementById('map-stats');
        if (statsEl) {
            statsEl.innerHTML = `
                Explore locations across 44 countries spanning 6 continents
            `;
        }

        console.log('Travel map loaded successfully!');

    } catch (error) {
        console.error('Error loading travel data:', error);
        const statsEl = document.getElementById('map-stats');
        if (statsEl) {
            statsEl.innerHTML = 'Error loading travel data. Please refresh the page.';
            statsEl.style.color = '#e74c3c';
        }
    }
}

// Initialize map when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure Leaflet CSS is loaded
    setTimeout(initializeTravelMap, 100);
});

console.log('Portfolio website loaded successfully! 🚀');
console.log('Toggle function version: 2.0');
