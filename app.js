// Day-by-Day Travel Itinerary Data
const itineraryData = [
    {
        day: 1,
        stateCode: "AP",
        stateName: "Andhra Pradesh",
        city: "Tirupati",
        vibe: "Spiritual",
        morning: "Alipiri Footpath climb through mist-covered hills (5:00 AM start).",
        afternoon: "Geological marvel Silathoranam (natural rock arch) inside Tirumala forest.",
        evening: "Ghee-laden Tirupati Laddu at sunset over the temple tank.",
        stay: "TTD Srinivasam Complex (Temple board run rooms)."
    },
    {
        day: 2,
        stateCode: "AP",
        stateName: "Andhra Pradesh",
        city: "Talakona Forest",
        vibe: "Rainy Peace",
        morning: "Hike to Talakona Waterfalls to see the golden rays hit the wet forest canopy.",
        afternoon: "Walk the hanging canopy bridge & dip feet in a hidden cold forest stream.",
        evening: "Andhra Ragi Sangati with spicy gravy at a local roadside mess.",
        stay: "Overnight Sleeper Train (Rayalaseema Express)."
    },
    {
        day: 3,
        stateCode: "TS",
        stateName: "Telangana",
        city: "Hyderabad",
        vibe: "Cultural",
        morning: "Climb 500 stairs to Moula Ali Hill to witness sunrise over Hyderabad.",
        afternoon: "Explore the ancient ruins of Golconda Fort; shoot aesthetic arch shots.",
        evening: "Hot Irani Chai & Osmania Biscuits at Nimrah Cafe by Charminar.",
        stay: "Beehive Hostel (Gachibowli backpacker hub)."
    },
    {
        day: 4,
        stateCode: "TS",
        stateName: "Telangana",
        city: "Hyderabad",
        vibe: "Cultural",
        morning: "Quiet walk on the Hussain Sagar Lake Promenade near the giant Buddha.",
        afternoon: "Enjoy specialty coffee at Roastery Coffee House in Jubilee Hills.",
        evening: "Devour world-famous Biryani at Shadab; board overnight train to Hampi.",
        stay: "Overnight Sleeper Train (Kacheguda to Hosapete)."
    },
    {
        day: 5,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Hampi",
        vibe: "Spiritual",
        morning: "Climb Matanga Hill for a legendary 360-degree golden sun rising over the ruins.",
        afternoon: "Rent a bicycle and visit the Stone Chariot in Vijaya Vittala temple.",
        evening: "Cross the river to Anegundi side and watch the sunset from Sanapur boulders.",
        stay: "Zostel Hampi (Nestled in green paddy fields)."
    },
    {
        day: 6,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Hampi",
        vibe: "Adventure",
        morning: "Meditation and quiet exploration at Hemakuta Hill temples.",
        afternoon: "Enjoy a traditional coracle ride on the Tungabhadra River & a lake swim.",
        evening: "Wood-fired pizza and raw mango juices at Mango Tree café.",
        stay: "The Goan Corner (Legendary budget backpackers home)."
    },
    {
        day: 7,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Bengaluru",
        vibe: "Cultural",
        morning: "Jog under massive bamboo groves at Cubbon Park.",
        afternoon: "Visit Blossom Book House; grab sour-dough pizza in Koramangala.",
        evening: "Sample a craft cider at a local microbrewery; catch late train to Mysore.",
        stay: "Be Animal Hostel (Koramangala green eco-hostel)."
    },
    {
        day: 8,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Mysore",
        vibe: "Spiritual",
        morning: "Run up the stone steps of Chamundi Hills to catch the sun rising.",
        afternoon: "Devour melt-in-the-mouth Mylari Dosa at Hotel Mylari.",
        evening: "Witness the magnificent lighting up of Mysore Palace (97,000 bulbs).",
        stay: "Zostel Mysore (Peaceful yoga hub in Gokulam)."
    },
    {
        day: 9,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Coorg",
        vibe: "Rainy Peace",
        morning: "Watch the mist sweep through the valleys at Raja's Seat.",
        afternoon: "Walk down to Abbey Falls and stand on the bridge for a cold spray.",
        evening: "Sip hot plantation-fresh coffee & eat spicy Coorg Pandi curry.",
        stay: "Zostel Coorg (Tucked deep inside a dripping coffee estate)."
    },
    {
        day: 10,
        stateCode: "KA",
        stateName: "Karnataka",
        city: "Coorg",
        vibe: "Adventure",
        morning: "Off-road Jeep Safari up Mandalpatti Peak in the pouring rain.",
        afternoon: "Visit Golden Temple at Bylakuppe; spin Tibetan prayer wheels.",
        evening: "Browse the local spice market; catch the evening bus down the ghats.",
        stay: "Wayanad Backpackers Hostel (Tea garden view)."
    },
    {
        day: 11,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Wayanad",
        vibe: "Rainy Peace",
        morning: "Watch the sunrise fog lift off Banasura Sagar Dam.",
        afternoon: "Trek up to Edakkal Caves to inspect prehistoric rock petroglyphs.",
        evening: "Indulge in Kappa (Tapioca) and fiery fish curry at a local Toddy Shop.",
        stay: "Zostel Wayanad (Wooden cabins overlooking tea hills)."
    },
    {
        day: 12,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Fort Kochi",
        vibe: "Cultural",
        morning: "Catch the sunrise mist drop over Lakkidi viewpoint; bus to Kochi.",
        afternoon: "Explore Jew Town's colorful streets, antique shops, and cafes.",
        evening: "Stroll along Fort Kochi beach to view Chinese Fishing Nets at sunset.",
        stay: "The Hosteller Fort Kochi (Colonial building backpacker hostel)."
    },
    {
        day: 13,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Munnar",
        vibe: "Rainy Peace",
        morning: "Witness an amazing Lockhart Gap sunrise over endless mist-covered tea gardens.",
        afternoon: "Explore Lakkam Waterfalls; sit on wet rocks amidst forest rain.",
        evening: "Eat hot banana fritters (Pazham Pori) with local cardamon tea.",
        stay: "Zostel Munnar (Ridge-top property with panoramic valley views)."
    },
    {
        day: 14,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Alleppey",
        vibe: "Rainy Peace",
        morning: "Quiet early walk through Pothamedu view point plantations; bus to Alleppey.",
        afternoon: "Ride a local public backwater ferry for ₹20 through the channels.",
        evening: "Relax at Alleppey Beach and view the decaying heritage iron pier.",
        stay: "Zostel Alleppey (Beachfront property with ocean view decks)."
    },
    {
        day: 15,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Varkala Cliff",
        vibe: "Rainy Peace",
        morning: "Peaceful morning walk along Odayam Beach's wet black sand.",
        afternoon: "Explore Varkala Cliff shops, handlooms, and ocean-facing cafes.",
        evening: "Sit at Darjeeling Cafe; listen to indie tunes & watch waves crash.",
        stay: "The Hosteller Varkala (Surf hostel near the cliff edge)."
    },
    {
        day: 16,
        stateCode: "KL",
        stateName: "Kerala",
        city: "Varkala Cliff",
        vibe: "Adventure",
        morning: "Early morning surfing session in the warm monsoon swells.",
        afternoon: "Ride a rented scooter along Kappil road (lake on one side, sea on other).",
        evening: "Relax at a cliff cafe; journal your reflections over a fresh juice.",
        stay: "Zostel Varkala (Aesthetic premium backpacker villa)."
    },
    {
        day: 17,
        stateCode: "TN",
        stateName: "Tamil Nadu",
        city: "Madurai",
        vibe: "Spiritual",
        morning: "Watch the morning bathing rituals on the banks of Vaigai River.",
        afternoon: "Explore the grand Meenakshi Temple and its Hall of 1000 Pillars.",
        evening: "Drink iconic Madurai Jigarthanda at Famous Jigarthanda stall.",
        stay: "Hotel Keerthi (Highly rated budget stay near the temple)."
    },
    {
        day: 18,
        stateCode: "TN",
        stateName: "Tamil Nadu",
        city: "Kodaikanal",
        vibe: "Rainy Peace",
        morning: "Climb to Coaker's Walk to see clouds drift rapidly through the valley.",
        afternoon: "Hike through the silent Pine Forest for dark, moody monsoon photos.",
        evening: "Rent a pedal boat in the mist on Kodaikanal Lake; eat hot buttered corn.",
        stay: "Zostel Kodaikanal (Cozy wooden cottage with fireplace rooms)."
    },
    {
        day: 19,
        stateCode: "TN",
        stateName: "Tamil Nadu",
        city: "Pondicherry",
        vibe: "Cultural",
        morning: "Sunrise meditation at Rock Beach promenade over the Bay of Bengal.",
        afternoon: "Rent a bicycle to explore yellow heritage houses of White Town.",
        evening: "Enjoy fresh croissants and french bread at Baker's Street cafe.",
        stay: "Micasa Hostels (Highly-rated yellow-walled hostel)."
    },
    {
        day: 20,
        stateCode: "TN",
        stateName: "Tamil Nadu",
        city: "Auroville",
        vibe: "Spiritual",
        morning: "Quiet sunrise beach walk; listen to waves in deep contemplation.",
        afternoon: "Walk the forest trail to visit the golden Matrimandir Dome.",
        evening: "Explore Auroville forest cafes on a moped; catch night bus to Chennai.",
        stay: "Overnight Sleeper Bus (Pondicherry to Chennai)."
    },
    {
        day: 21,
        stateCode: "TN",
        stateName: "Tamil Nadu",
        city: "Chennai & Return",
        vibe: "Cultural",
        morning: "Watch sunrise over Marina Beach; see traditional fishermen bring catches.",
        afternoon: "Eat traditional meals on a banana leaf at Saravana Bhavan; train back.",
        evening: "Arrive back in Tirupati, completing the sacred healing loop.",
        stay: "End of Journey / Return Home."
    }
];

// Packing Checklist Data
const packingList = {
    clothing: [
        "3x Quick-Dry Synthetic T-Shirts",
        "2x Light Linen/Cotton Shirts",
        "1x Modest Temple wear (Kurta/Dhoti/Salwar)",
        "2x Lightweight Cargo Pants",
        "1x Rain Poncho / Sturdy Umbrella",
        "1x Light Fleece/Windbreaker (for hill stations)"
    ],
    gear: [
        "1x Sturdy Trail Running Shoes",
        "1x Waterproof Sandals/Crocs",
        "1x 20,000mAh Power Bank",
        "1x 10L Waterproof Dry-Bag",
        "1x Travel Adapter & Long Cable",
        "1x Phone Tripod/Gimbal"
    ],
    care: [
        "Odomos Mosquito Repellent Spray",
        "Fast-drying Microfiber Towel",
        "First-Aid (ORS, Paracetamol, Band-aids)",
        "Refillable Steel Water Bottle",
        "Hand sanitizer & Wet wipes",
        "Sunscreen & Lip balm"
    ]
};

// State code to full name mapping
const stateMapping = {
    "AP": "Andhra Pradesh",
    "TS": "Telangana",
    "KA": "Karnataka",
    "KL": "Kerala",
    "TN": "Tamil Nadu"
};

// Initialize elements
document.addEventListener("DOMContentLoaded", () => {
    // Render Itinerary Cards
    renderItinerary("all", "all");
    
    // Setup Filters
    setupFilters();
    
    // Render Packing List
    renderPackingList();

    // Setup Budget Slider
    setupBudgetSlider();

    // Setup Audio Synthesizer
    setupRainSynthesizer();

    // Initialize Lucide Icons
    lucide.createIcons();
});

// Render Itinerary Cards based on State & Vibe
function renderItinerary(stateFilter, vibeFilter) {
    const grid = document.getElementById("itineraryGrid");
    grid.innerHTML = "";
    
    const filteredData = itineraryData.filter(item => {
        const stateMatch = stateFilter === "all" || item.stateCode === stateFilter;
        const vibeMatch = vibeFilter === "all" || item.vibe === vibeFilter;
        return stateMatch && vibeMatch;
    });

    if (filteredData.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i data-lucide="alert-circle" style="width:48px;height:48px;color:var(--accent-purple);"></i>
                <p>No locations match this combination. Try resetting your filters.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    filteredData.forEach(item => {
        const card = document.createElement("div");
        card.className = "day-card";
        card.setAttribute("data-state-code", item.stateCode);
        
        card.innerHTML = `
            <div class="card-header">
                <span class="day-num">Day ${item.day}</span>
                <span class="vibe-tag vibe-${item.vibe.replace(/\s+/g, '').toLowerCase()}">${item.vibe}</span>
            </div>
            <h3 class="location-title">${item.city}, ${item.stateCode}</h3>
            <div class="card-body">
                <div class="card-row morning">
                    <i data-lucide="sunrise"></i>
                    <div class="card-row-content">
                        <strong>Morning:</strong> <span>${item.morning}</span>
                    </div>
                </div>
                <div class="card-row afternoon">
                    <i data-lucide="camera"></i>
                    <div class="card-row-content">
                        <strong>Afternoon:</strong> <span>${item.afternoon}</span>
                    </div>
                </div>
                <div class="card-row evening">
                    <i data-lucide="sunset"></i>
                    <div class="card-row-content">
                        <strong>Evening:</strong> <span>${item.evening}</span>
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <i data-lucide="home"></i>
                <div class="stay-info">
                    <strong>Budget Stay</strong>
                    <span>${item.stay}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });

    // Re-initialize icons inside new cards
    lucide.createIcons();
}

// Setup state and vibe filters
function setupFilters() {
    const stateFilters = document.getElementById("stateFilters");
    const vibeFilters = document.getElementById("vibeFilters");
    
    let activeState = "all";
    let activeVibe = "all";

    stateFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            stateFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            activeState = e.target.getAttribute("data-filter");
            renderItinerary(activeState, activeVibe);
            updateMapHighlight(activeState);
        }
    });

    vibeFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            vibeFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            activeVibe = e.target.getAttribute("data-filter");
            renderItinerary(activeState, activeVibe);
        }
    });
}

// Highlight the state step in the Logistical Map when filtering
function updateMapHighlight(stateCode) {
    const steps = document.querySelectorAll(".route-step");
    steps.forEach(step => {
        step.classList.remove("active");
        if (stateCode === "all" || step.getAttribute("data-state") === stateCode) {
            step.classList.add("active");
        }
    });
}

// Setup Dynamic Budget Calculator
function setupBudgetSlider() {
    const slider = document.getElementById("budgetSlider");
    const display = document.getElementById("budgetValue");
    
    const transportVal = document.getElementById("val-transport");
    const staysVal = document.getElementById("val-stays");
    const foodVal = document.getElementById("val-food");
    const activitiesVal = document.getElementById("val-activities");
    const bufferVal = document.getElementById("val-buffer");

    function updateBudget(total) {
        display.innerText = "₹" + Number(total).toLocaleString('en-IN');
        
        // Percent allocations
        const transport = Math.round(total * 0.19);
        const stays = Math.round(total * 0.30);
        const food = Math.round(total * 0.27);
        const activities = Math.round(total * 0.12);
        const buffer = Math.round(total * 0.12);

        transportVal.innerText = "₹" + transport.toLocaleString('en-IN');
        staysVal.innerText = "₹" + stays.toLocaleString('en-IN');
        foodVal.innerText = "₹" + food.toLocaleString('en-IN');
        activitiesVal.innerText = "₹" + activities.toLocaleString('en-IN');
        bufferVal.innerText = "₹" + buffer.toLocaleString('en-IN');
    }

    slider.addEventListener("input", (e) => {
        updateBudget(e.target.value);
    });

    // Initialize with default ₹50,000 value
    updateBudget(slider.value);
}

// Render Packing List items with localStorage persistence
function renderPackingList() {
    const categories = ["clothing", "gear", "care"];
    
    categories.forEach(cat => {
        const container = document.getElementById(`list-${cat}`);
        container.innerHTML = "";
        
        packingList[cat].forEach((item, index) => {
            const li = document.createElement("li");
            const storageKey = `packing_${cat}_${index}`;
            const isChecked = localStorage.getItem(storageKey) === "true";
            
            li.className = `checklist-item ${isChecked ? 'checked' : ''}`;
            
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = isChecked;
            checkbox.id = storageKey;
            
            const label = document.createElement("span");
            label.innerText = item;
            
            li.appendChild(checkbox);
            li.appendChild(label);
            container.appendChild(li);
            
            // Toggle check event
            li.addEventListener("click", (e) => {
                // If label or wrapper clicked, toggle checkbox
                if (e.target !== checkbox) {
                    checkbox.checked = !checkbox.checked;
                }
                
                localStorage.setItem(storageKey, checkbox.checked);
                if (checkbox.checked) {
                    li.classList.add("checked");
                } else {
                    li.classList.remove("checked");
                }
                updatePackingProgress();
            });
        });
    });
    
    updatePackingProgress();
}

// Calculate and update packing checklist progress bar
function updatePackingProgress() {
    const totalCheckboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]').length;
    const checkedCheckboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]:checked').length;
    
    const percentage = totalCheckboxes > 0 ? Math.round((checkedCheckboxes / totalCheckboxes) * 100) : 0;
    
    document.getElementById("packPercent").innerText = `${percentage}%`;
    document.getElementById("packProgressFill").style.width = `${percentage}%`;
}

// Soundscape: Web Audio API Rain & Thunder Synthesizer (Zero-asset sound generator)
function setupRainSynthesizer() {
    const toggleBtn = document.getElementById("rainToggle");
    const soundIcon = document.getElementById("soundIcon");
    const rainOverlay = document.getElementById("rainOverlay");
    
    let audioCtx = null;
    let rainSource = null;
    let thunderInterval = null;
    let isPlaying = false;

    // Pink noise buffer generator for rain sound
    function createPinkNoiseBuffer(ctx) {
        const bufferSize = 4 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        let b0, b1, b2, b3, b4, b5, b6;
        b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
        
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
            output[i] *= 0.11; // rescale
            b6 = white * 0.115926;
        }
        return noiseBuffer;
    }

    function startRain() {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Rain Noise Node
        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = createPinkNoiseBuffer(audioCtx);
        noiseNode.loop = true;
        
        // Lowpass filter to make it sound like gentle patter
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1000;
        
        // Highpass filter to cut out deep rumbles from main rain (leaves room for thunder)
        const highpass = audioCtx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.value = 200;

        // Master gain for rain
        const rainGain = audioCtx.createGain();
        rainGain.gain.setValueAtTime(0.08, audioCtx.currentTime); // keep it soft

        // Connect rain chain
        noiseNode.connect(filter);
        filter.connect(highpass);
        highpass.connect(rainGain);
        rainGain.connect(audioCtx.destination);
        
        noiseNode.start(0);
        rainSource = noiseNode;

        // Thunder synthesizer triggers randomly every 15-30 seconds
        triggerThunder();
        thunderInterval = setInterval(triggerThunder, 20000 + Math.random() * 15000);
    }

    function triggerThunder() {
        if (!audioCtx || audioCtx.state === 'suspended') return;

        // Thunder sound built using a bandpass-filtered noise node with rapid rise and slow decay
        const thunderBuffer = createPinkNoiseBuffer(audioCtx);
        const thunderSource = audioCtx.createBufferSource();
        thunderSource.buffer = thunderBuffer;

        const thunderFilter = audioCtx.createBiquadFilter();
        thunderFilter.type = 'bandpass';
        thunderFilter.frequency.setValueAtTime(80, audioCtx.currentTime); // low rumble frequency
        thunderFilter.Q.setValueAtTime(2.0, audioCtx.currentTime);

        const thunderGain = audioCtx.createGain();
        const now = audioCtx.currentTime;
        
        // Simulating the envelopes of rolling thunder (soft rise, peak, stutter, slow drop)
        thunderGain.gain.setValueAtTime(0, now);
        thunderGain.gain.linearRampToValueAtTime(0.15, now + 0.5); // strike
        thunderGain.gain.linearRampToValueAtTime(0.05, now + 1.2); // rumble down
        thunderGain.gain.linearRampToValueAtTime(0.08, now + 1.8); // second swell
        thunderGain.gain.exponentialRampToValueAtTime(0.001, now + 8.0); // slow decay to 0

        thunderSource.connect(thunderFilter);
        thunderFilter.connect(thunderGain);
        thunderGain.connect(audioCtx.destination);

        thunderSource.start(0);
    }

    function stopRain() {
        if (rainSource) {
            rainSource.stop();
            rainSource.disconnect();
            rainSource = null;
        }
        if (thunderInterval) {
            clearInterval(thunderInterval);
            thunderInterval = null;
        }
        if (audioCtx) {
            audioCtx.close();
            audioCtx = null;
        }
    }

    toggleBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        
        if (isPlaying) {
            startRain();
            toggleBtn.classList.add("active");
            rainOverlay.classList.add("active");
            soundIcon.setAttribute("data-lucide", "volume-2");
        } else {
            stopRain();
            toggleBtn.classList.remove("active");
            rainOverlay.classList.remove("active");
            soundIcon.setAttribute("data-lucide", "volume-x");
        }
        lucide.createIcons();
    });
}
