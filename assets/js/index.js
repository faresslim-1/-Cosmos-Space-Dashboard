// WRITE YOUR JS CODE HERE
const appSection = document.querySelectorAll(".app-section");
const navItems = document.querySelectorAll(".nav-link")

// elements
const apodImg = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodDate = document.getElementById("apod-date");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodCopyright = document.getElementById("apod-copyright");
const apodLoading = document.getElementById("apod-loading");
const dateInput = document.getElementById("apod-date-input");
const loadBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");


for (const element of navItems) {


    element.addEventListener("click", function () {

        for (const nav of navItems) {
            nav.classList.remove(
                "bg-blue-500/10",
                "text-blue-400"
            )
            nav.classList.add(
                "hover:bg-slate-800",
                "text-slate-300"
            );

        }

        element.classList.add(
            "bg-blue-500/10",
            "text-blue-400"
        );

        element.classList.remove(
            "hover:bg-slate-800",
            "text-slate-300"
        );
        const targetSection = element.dataset.section
        //hide every section
        for (const elem of appSection) {
            elem.classList.add("hidden")
        }
        //show active sectiion
        const activeSection = document.querySelector(`.app-section[data-section="${targetSection}"]`)
        if (activeSection) {
            activeSection.classList.remove("hidden")
            if (targetSection === "today-in-space") {
                loadApod();
            }
            else if (targetSection === "launches") {
                loadLaunches();
            }
        }


    })
};


//API connection

async function loadApod(date = "") {
    apodLoading.classList.remove("hidden");
    apodImg.classList.add("hidden")

    let url =
        "https://api.nasa.gov/planetary/apod?api_key=RLVwcOnesc9dI6Dzkqpvg4lAHCRkqXGUdqk00qZ5";

    if (date) {
        url += `&date=${date}`;
    }

    const result = await fetch(url);

    console.log(result.status);

    if (!result.ok) {
        apodLoading.classList.add("hidden");
        apodImg.classList.remove("hidden")

        alert("Failed to load data from NASA API");
        return;
    }

    const data = await result.json();

    // image or video
    if (data.media_type === "image") {
        apodImg.src = data.url;
    } else {
        apodImg.src = "./assets/images/placeholder.webp";
    }
    apodImg.classList.remove("hidden");

    apodTitle.textContent = data.title;
    apodExplanation.textContent = data.explanation;

    apodDate.textContent = `Astronomy Picture of the Day - ${data.date}`;
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    apodDateInfo.textContent = data.date;
    apodMediaType.textContent = data.media_type;

    apodCopyright.textContent =
        data.copyright ? `© ${data.copyright}` : "© NASA";

    apodLoading.classList.add("hidden");

    console.log(data);

}



// load today image on page load
loadApod();

// load by date
loadBtn.addEventListener("click", function () {
    if (dateInput.value) {
        loadApod(dateInput.value);
    }
});

// load today again
todayBtn.addEventListener("click", function () {
    dateInput.value = "";
    loadApod();
});


const launchesGrid = document.getElementById("launches-grid");
const featuredLaunch = document.getElementById("featured-launch");

async function loadLaunches() {
    const url = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"; // latest upcoming launches
    const result = await fetch(url);

    if (!result.ok) {
        alert("Failed to load launches data");
        return;
    }

    const data = await result.json();
    const launches = data.results;

    // featured launch (first item)
    if (launches.length > 0) {
        const launch = launches[0];
        featuredLaunch.innerHTML = `
            <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
                <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                    <div>
                        <h3 class="text-3xl font-bold mb-3">${launch.name}</h3>
                        <p class="text-slate-300 leading-relaxed mb-4">${launch.mission ? launch.mission.description : "No mission description"}</p>
                        <p class="text-sm text-slate-400 mb-1">Launch Date: ${new Date(launch.net).toLocaleDateString()}</p>
                        <p class="text-sm text-slate-400 mb-1">Launch Provider: ${launch.launch_service_provider.name}</p>
                    </div>
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
                        <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                    </div>
                </div>
            </div>
        `;
    }

    // clear previous cards
    launchesGrid.innerHTML = "";

    // other launches
    launches.slice(1).forEach(launch => {
        const card = document.createElement("div");
        card.className = "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";
        card.innerHTML = `
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <i class="fas fa-rocket text-5xl text-slate-700"></i>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
                <p class="text-sm text-slate-400">Provider: ${launch.launch_service_provider.name}</p>
                <div class="space-y-2 mt-2">
                    <p class="text-sm text-slate-300">Date: ${new Date(launch.net).toLocaleDateString()}</p>
                    <p class="text-sm text-slate-300">Time: ${new Date(launch.net).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} UTC</p>
                    <p class="text-sm text-slate-300">Rocket: ${launch.rocket?.configuration?.name || "Unknown"}</p>
                    <p class="text-sm text-slate-300">Location: ${launch.pad?.name || "Unknown"}</p>
                </div>
            </div>
        `;
        launchesGrid.appendChild(card);
    });
}

// plantes api there is an internal error 500 can not fetch the data

const planetsData = {
    mercury: {
        name: "Mercury",
        image: "./assets/images/mercury.png",
        description: "Mercury is the smallest planet and closest to the Sun.",
        distance: "57.9M km",
        radius: "2,440 km",
        mass: "3.30 × 10²³ kg",
        density: "5.43 g/cm³",
        orbital: "88 days",
        rotation: "59 days",
        moons: "0",
        gravity: "3.7 m/s²",
        discoverer: "Known since antiquity",
        discoveryDate: "Ancient"
    },

    venus: {
        name: "Venus",
        image: "./assets/images/venus.png",
        description: "Venus is the hottest planet with a thick toxic atmosphere.",
        distance: "108.2M km",
        radius: "6,052 km",
        mass: "4.87 × 10²⁴ kg",
        density: "5.24 g/cm³",
        orbital: "225 days",
        rotation: "243 days",
        moons: "0",
        gravity: "8.87 m/s²",
        discoverer: "Known since antiquity",
        discoveryDate: "Ancient"
    },

    earth: {
        name: "Earth",
        image: "./assets/images/earth.png",
        description: "Earth is the only known planet to support life.",
        distance: "149.6M km",
        radius: "6,371 km",
        mass: "5.97 × 10²⁴ kg",
        density: "5.51 g/cm³",
        orbital: "365 days",
        rotation: "24 hours",
        moons: "1",
        gravity: "9.8 m/s²",
        discoverer: "Known since antiquity",
        discoveryDate: "Ancient"
    },

    mars: {
        name: "Mars",
        image: "./assets/images/mars.png",
        description: "Mars is known as the Red Planet.",
        distance: "227.9M km",
        radius: "3,390 km",
        mass: "6.42 × 10²³ kg",
        density: "3.93 g/cm³",
        orbital: "687 days",
        rotation: "24.6 hours",
        moons: "2",
        gravity: "3.71 m/s²",
        discoverer: "Known since antiquity",
        discoveryDate: "Ancient"
    },
    jupiter: {
  name: "Jupiter",
  image: "./assets/images/jupiter.png",
  description: "Jupiter is the largest planet in the Solar System and is known for its Great Red Spot.",
  distance: "778.5M km",
  radius: "69,911 km",
  mass: "1.90 × 10²⁷ kg",
  density: "1.33 g/cm³",
  orbital: "12 years",
  rotation: "9.9 hours",
  moons: "95",
  gravity: "24.79 m/s²",
  discoverer: "Known since antiquity",
  discoveryDate: "Ancient"
},
saturn: {
  name: "Saturn",
  image: "./assets/images/saturn.png",
  description: "Saturn is famous for its stunning ring system made of ice and rock.",
  distance: "1.43B km",
  radius: "58,232 km",
  mass: "5.68 × 10²⁶ kg",
  density: "0.69 g/cm³",
  orbital: "29 years",
  rotation: "10.7 hours",
  moons: "146",
  gravity: "10.44 m/s²",
  discoverer: "Known since antiquity",
  discoveryDate: "Ancient"
},
uranus: {
  name: "Uranus",
  image: "./assets/images/uranus.png",
  description: "Uranus rotates on its side and has a blue-green color due to methane in its atmosphere.",
  distance: "2.87B km",
  radius: "25,362 km",
  mass: "8.68 × 10²⁵ kg",
  density: "1.27 g/cm³",
  orbital: "84 years",
  rotation: "17.2 hours",
  moons: "27",
  gravity: "8.69 m/s²",
  discoverer: "William Herschel",
  discoveryDate: "1781"
},
neptune: {
  name: "Neptune",
  image: "./assets/images/neptune.png",
  description: "Neptune is the windiest planet, with storms reaching supersonic speeds.",
  distance: "4.5B km",
  radius: "24,622 km",
  mass: "1.02 × 10²⁶ kg",
  density: "1.64 g/cm³",
  orbital: "165 years",
  rotation: "16.1 hours",
  moons: "14",
  gravity: "11.15 m/s²",
  discoverer: "Johann Galle",
  discoveryDate: "1846"
}

};


// elements
const planetCards = document.querySelectorAll(".planet-card");

const detailImage = document.getElementById("planet-detail-image");
const detailName = document.getElementById("planet-detail-name");
const detailDesc = document.getElementById("planet-detail-description");

const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbital = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");

const planetDiscoverer = document.getElementById("planet-discoverer");
const planetDiscoveryDate = document.getElementById("planet-discovery-date");
planetCards.forEach(card => {
    card.addEventListener("click", () => {
        const planetId = card.dataset.planetId;
        const planet = planetsData[planetId];

        if (!planet) return;

        detailImage.src = planet.image;
        detailName.textContent = planet.name;
        detailDesc.textContent = planet.description;

        planetDistance.textContent = planet.distance;
        planetRadius.textContent = planet.radius;
        planetMass.textContent = planet.mass;
        planetDensity.textContent = planet.density;
        planetOrbital.textContent = planet.orbital;
        planetRotation.textContent = planet.rotation;
        planetMoons.textContent = planet.moons;
        planetGravity.textContent = planet.gravity;

        planetDiscoverer.textContent = planet.discoverer;
        planetDiscoveryDate.textContent = planet.discoveryDate;
    });
});
