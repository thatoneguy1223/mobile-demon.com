// Zone Data - EXPANDED TO INCLUDE MORE CITIES/ZIPS
const zoneCities = {
    "Zone A - Central STL": [
        "63101", "63103", "63108", "63110", "63139", // Added 63103, 63108, 63110, 63139
        "downtown", "midtown", "soulard", "southcity", "central west end", "forest park",
        "clayton", "university city", "grand center", "the loop", "laclede's landing" // Added more neighborhoods/hubs
    ],
    "Zone B - West County": [
        "63119", "63011", "63021", "63040", // Added 63011, 63021, 63040
        "chesterfield", "ballwin", "manchester", "ellisville", "wildwood", "des peres",
        "creve coeur", "kirkwood", "sunset hills", "town and country", "fenton", "eureka" // Added more West County cities
    ],
    "Zone C - Metro East (IL)": [
        "62220", "62201", "62040", "62208", // Added 62201, 62040, 62208
        "collinsville", "belleville", "edwardsville", "granite city", "o'fallon",
        "fairview heights", "mascoutah", "alta siegfried", "east st. louis" // Added more IL towns
    ],
    "Zone D1 - JeffCo Core": [
        "63010", "63019", "63020", "63028", "63048", "63050", "63070",
        "arnold", "festus", "hillsboro", "pevely", "de soto", "herculaneum", 
        "crystal city", "imperial", "barnhart", "high ridge"
    ],
    "Zone D2 - JeffCo Rural": [
        "63012", "63015", "63016", "63023", "63030", "63041", "63047",
        "63049", "63051", "63052", "63053", "63057", "63065", "63066",
        "63072", "63627",
        "antonia", "bailey", "beck", "belews creek", "bushburg", "byers", 
        "byrnesville", "danby", "dittmer", "donnell", "fletcher", "flucom",
        "frumet", "goldman", "grubville", "hematite", "hoene spring",
        "house springs", "jarvis", "knorpp", "local", "ludwig",
        "mapaville", "maxville", "melzo", "morse mill", "mount freedom", "munsons",
        "oakvale", "oermann", "otto", "papin", "plattin", "regina", 
        "riverside", "rock creek", "rockford beach", "seckman", "selma",
        "silica", "spring forest", "sulphur springs", "sunnyside", "ten brook",
        "valles mines", "victoria", "vineland", "ware", "weber hill", "wickes",
        "lake tekakwitha", "cedar hill lakes", "labarque creek"
    ]
};

const zoneDetails = {
    "A": {
        name: "Zone A - Central STL",
        description: "This zone covers the bustling urban core of St. Louis, including major business districts, cultural landmarks, and residential neighborhoods. We guarantee rapid response and premium service levels in this high-priority area.",
        hours: "Monday - Friday: 8:00 AM - 6:00 PM (Emergency 24/7 Hotline Available)",
        escalation: "Central Dispatch: (314) 555-0100. Email: central@thatoneserver.com",
        cities: zoneCities["Zone A - Central STL"]
    },
    "B": {
        name: "Zone B - West County",
        description: "Serving the suburban communities west of the city, this zone is characterized by affluent residential areas and major corporate campuses. Our services here focus on scheduled maintenance and managed IT solutions.",
        hours: "Monday - Friday: 9:00 AM - 5:00 PM",
        escalation: "West County Support: (314) 555-0101. Email: westcounty@thatoneserver.com",
        cities: zoneCities["Zone B - West County"]
    },
    "C": {
        name: "Zone C - Metro East (IL)",
        description: "Our coverage extends across the Mississippi River to serve key Illinois communities. This area is a crucial logistical hub with a mix of residential and industrial clients, requiring specialized cross-state planning.",
        hours: "Monday - Friday: 9:00 AM - 5:00 PM",
        escalation: "Metro East Operations: (618) 555-0102. Email: metroeast@thatoneserver.com",
        cities: zoneCities["Zone C - Metro East (IL)"]
    },
    "D1": {
        name: "Zone D1 - JeffCo Core",
        description: "Focused on the more populated municipalities and key commercial corridors within Jefferson County, this zone benefits from our localized dispatch center ensuring efficient service delivery.",
        hours: "Monday - Friday: 8:30 AM - 5:30 PM",
        escalation: "Jefferson Core Team: (636) 555-0103. Email: jeffcore@thatoneserver.com",
        cities: zoneCities["Zone D1 - JeffCo Core"]
    },
    "D2": {
        name: "Zone D2 - JeffCo Rural",
        description: "This zone serves the more rural, geographically expansive areas of Jefferson County, providing reliable services to smaller towns and remote locations. Note that response times may be slightly longer due to travel distances.",
        hours: "Monday - Friday: 8:30 AM - 5:30 PM",
        escalation: "Jefferson Rural Team: (636) 555-0104. Email: jeffrural@thatoneserver.com",
        cities: zoneCities["Zone D2 - JeffCo Rural"]
    }
};

// DOM Elements
const pageContainer = document.getElementById('pageContainer');
const lookupForm = document.getElementById("lookupForm");
const lookupInput = document.getElementById("lookupInput");
const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
const zoneDetailsContainer = document.getElementById('zoneDetailsContainer');
const messageBox = document.getElementById('messageBox');
const messageBoxContent = document.getElementById('messageBoxContent');

/**
 * Function to show/hide the custom message box
 * @param {string} messageHtml The HTML content to display inside the message box.
 */
function showMessageBox(messageHtml) {
    messageBoxContent.innerHTML = messageHtml;
    messageBox.classList.remove('hidden');
}

/**
 * Function to hide the custom message box
 */
function hideMessageBox() {
    messageBox.classList.add('hidden');
}

/**
 * Transitions the view to the specified page ID using CSS transform.
 * @param {string} pageId The ID of the page to show ('main' or 'details').
 */
function showPage(pageId) {
    if (pageId === 'main') {
        pageContainer.style.transform = 'translateX(0%)';
    } else {
        pageContainer.style.transform = 'translateX(-50%)';
    }
}

/**
 * Renders the details for a specific zone.
 * @param {string} zoneId The ID of the zone to render.
 */
function renderZoneDetails(zoneId) {
    const details = zoneDetails[zoneId];
    if (!details) {
        console.error("Zone details not found for ID:", zoneId);
        return;
    }

    // Create a nicely formatted, responsive list of cities/zips
    const cityList = details.cities.sort().map((city, index) => {
        // Zip codes (all digits) get a blue tag; city names get a gray tag.
        const isZip = /^\d+$/.test(city);
        const colorClass = isZip ? 'bg-blue-100 text-blue-700 font-mono' : 'bg-gray-200 text-gray-700 font-medium';

        // Add a slight animation delay to each item
        const delay = index * 20; 

        return `<span class="inline-block px-3 py-1 ${colorClass} text-sm rounded-full whitespace-nowrap transform transition-transform duration-200 hover:scale-105 animate-fade-in-up" style="animation-delay: ${delay}ms;">${city.toUpperCase()}</span>`;
    }).join('');

    const detailsHtml = `
        <button onclick="showPage('main')" class="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1">
            <!-- Icon: Chevron Left -->
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to Zones Overview
        </button>

        <h2 class="text-4xl sm:text-5xl font-extrabold mb-2 text-blue-700">${details.name}</h2>
        <p class="text-lg text-gray-600 mb-8">${details.description}</p>

        <div class="space-y-6">
            <!-- Operating Hours Card -->
            <div class="p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500">
                <h4 class="flex items-center gap-3 font-semibold text-blue-700 text-xl mb-2">
                    <!-- Icon: Clock -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    Operating Hours
                </h4>
                <p class="text-gray-800 text-base">${details.hours}</p>
            </div>

            <!-- Escalation Card -->
            <div class="p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500">
                <h4 class="flex items-center gap-3 font-semibold text-blue-700 text-xl mb-2">
                    <!-- Icon: Phone -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2 2h-1c-5.8 0-11.2-1.99-15.08-5.74.88-1.52 1.6-2.9 2.1-4.14"/><path d="M12 2a10 10 0 0 0-4 1c-1.3 1-2.4 2.2-3.3 3.6"/><path d="M15 9h5l-1 5"/></svg>
                    Escalation & Contact
                </h4>
                <p class="text-gray-800 text-base">${details.escalation}</p>
            </div>

            <!-- Coverage Area Card -->
            <div class="p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500">
                <h4 class="flex items-center gap-3 font-semibold text-blue-700 text-xl mb-4">
                    <!-- Icon: Map Pin -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    Included Cities and Zip Codes
                </h4>
                <!-- Responsive flex wrap container for tags (with scroll if needed for D2) -->
                <div class="flex flex-wrap gap-2 pt-2 max-h-96 overflow-y-auto p-2 border border-gray-100 rounded-lg">
                    ${cityList}
                </div>
            </div>
        </div>
    `;

    zoneDetailsContainer.innerHTML = detailsHtml;
    // Force re-animation when content changes
    zoneDetailsContainer.classList.remove('animate-pop-in');
    void zoneDetailsContainer.offsetWidth; // Trigger reflow
    zoneDetailsContainer.classList.add('animate-pop-in');

    // Finally, transition the view
    showPage('details');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Zip/City Lookup Form
    lookupForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const input = lookupInput.value.trim().toLowerCase();

        if (!input) {
            const validationHtml = `
                <div class="animate-fade-in text-red-600">
                    <div class="text-center mb-3 text-4xl">⚠️</div>
                    <p class="text-xl font-bold text-gray-800 mb-2">Input Required</p>
                    <p class="text-gray-600">Please enter a zip code or city name to check coverage.</p>
                    <button onclick="hideMessageBox()" class="mt-6 px-6 py-2 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 transition-colors">Okay</button>
                </div>
            `;
            showMessageBox(validationHtml);
            return;
        }

        // Show searching message
        const searchingHtml = `
            <div class="flex flex-col items-center animate-fade-in">
                <svg class="animate-spin h-8 w-8 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p class="text-lg font-bold text-blue-800">Checking coverage for <span class="text-blue-500">"${input}"</span>...</p>
            </div>
        `;
        showMessageBox(searchingHtml);

        // Simulate API lookup delay
        setTimeout(() => {
            let foundZoneName = null;
            let foundZoneId = null;

            // Iterate through the zones to find a match
            for (const [zoneName, entries] of Object.entries(zoneCities)) {
                if (entries.map(e => e.toLowerCase()).includes(input)) {
                    foundZoneName = zoneName;
                    // Extract the Zone ID (e.g., "Zone A - Central STL" -> "A")
                    foundZoneId = zoneName.match(/Zone\s(.*?)\s/)?.[1] || zoneName.split(" ")[1].replace('-', '');
                    break;
                }
            }

            if (foundZoneName) {
                const successHtml = `
                    <div class="animate-fade-in">
                        <div class="text-center text-green-600 mb-4 text-4xl">
                            <!-- Checkmark Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <p class="text-xl font-bold text-gray-800 mb-2">Coverage Confirmed!</p>
                        <p class="text-gray-600">Your location is covered by:</p>
                        <p class="font-extrabold text-blue-600 text-2xl mt-1">${foundZoneName}</p>
                        <div class="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                            <button onclick="hideMessageBox()" class="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 transition-colors">Close</button>
                            <button onclick="hideMessageBox(); renderZoneDetails('${foundZoneId}')" class="flex-1 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">View Details</button>
                        </div>
                    </div>
                `;
                showMessageBox(successHtml);
            } else {
                const failHtml = `
                    <div class="animate-fade-in">
                        <div class="text-center text-red-600 mb-4 text-4xl">
                            <!-- X Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <p class="text-xl font-bold text-gray-800 mb-2">Out of Service Area</p>
                        <p class="text-gray-600">We couldn't find a zone for "${input}".</p>
                        <p class="text-sm text-gray-500 mt-2">Please check for typos or contact our sales team.</p>
                        <div class="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                            <button onclick="hideMessageBox()" class="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 transition-colors">Try Again</button>
                            <a href="mailto:support@thatoneserver.com" class="flex-1 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors text-center">Contact Sales</a>
                        </div>
                    </div>
                `;
                showMessageBox(failHtml);
            }
        }, 800); // Simulated API lookup delay
    });

    // View Details Buttons
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const zoneId = this.getAttribute('data-zone');
            renderZoneDetails(zoneId);
        });
    });

    // Set initial page view
    showPage('main');
});
