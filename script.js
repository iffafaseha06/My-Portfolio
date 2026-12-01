/* =====================================
   PERSISTENT SPOTIFY PLAYER
===================================== */

if (!document.querySelector("body > .music-player")) {
    const player = document.createElement("details");
    player.className = "music-player";

    player.innerHTML = `
        <summary>
            <span>♫</span>
            <div class="music-info">
                <strong>My Favourite Playlist</strong>
                <small>Spotify</small>
            </div>
            <span class="music-arrow">⌄</span>
        </summary>

        <iframe
         src="https://open.spotify.com/embed/playlist/37i9dQZF1E37pYeaMZGJG1?utm_source=generator&si=bd8d932b37b14d45"   
            width="100%"
            height="152"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
        </iframe>
    `;

    document.body.insertBefore(
        player,
        document.querySelector("footer")
    );
}


/* =====================================
   LIVE FLIP CLOCK
===================================== */

if (!document.getElementById("liveClock")) {
    const clockBox = document.createElement("div");

    clockBox.className = "live-clock";

    clockBox.innerHTML = `
        <p>MALAYSIA TIME · MYT</p>
        <div id="liveClock" class="flip-clock"></div>
        <p id="liveDate"></p>
    `;

    document.querySelector("main").before(clockBox);
}

const clock = document.getElementById("liveClock");

clock.innerHTML = `
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
    <span class="flip-colon">:</span>
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
    <span class="flip-colon">:</span>
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
`;

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kuala_Lumpur",
        hour12: false
    }).replace(/:/g, "");

    const digits = clock.querySelectorAll(".flip-digit");

    digits.forEach((digit, index) => {

        if (digit.textContent !== time[index]) {

            digit.textContent = time[index];

            digit.classList.remove("flip-animation");

            void digit.offsetWidth;

            digit.classList.add("flip-animation");
        }
    });

    document.getElementById("liveDate").textContent =
        now.toLocaleDateString("en-GB", {
            timeZone: "Asia/Kuala_Lumpur",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);

function toggleClock() {

    const clockBox = document.querySelector(".live-clock");

    const currentPage = window.location.pathname.split("/").pop();

    const isHome = currentPage === "index.html" || currentPage === "";

    if (clockBox) {
        clockBox.style.display = isHome ? "" : "none";
    }
}

toggleClock();

/* =====================================
   ABOUT ME - MY INTERESTS
===================================== */

function showInterest(id) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = panel.style.display === "block";

    document.querySelectorAll(".interest-panel")
        .forEach(item => {
            item.style.display = "none";
        });

    document.querySelectorAll(".interest-card")
        .forEach(card => {
            card.classList.remove("active");
        });

    document.querySelectorAll(".song-item audio")
        .forEach(audio => {
            audio.pause();
        });

    if (!isOpen) {

        panel.style.display = "block";

        document.querySelector(
            '.interest-card[onclick="showInterest(\'' + id + '\')"]'
        )?.classList.add("active");
    }
}


/* PLAY ONE MP3 SONG AT A TIME */

document.addEventListener("play", function(event) {

    document.querySelectorAll("audio").forEach(audio => {

        if (audio !== event.target) {
            audio.pause();
        }

    });

}, true);


/* =====================================
   EXPERIENCE - AREAS OF INVOLVEMENT
===================================== */

function openArea(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".area-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".area-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   FAMILY - FAMILY MEMBERS
===================================== */

function openFamily(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".family-member-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".family-member-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   GALLERY - FAVOURITE MEMORIES
===================================== */

function openAlbum(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".gallery-album-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".gallery-album-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   GALLERY - MY ACHIEVEMENTS
===================================== */

function openAchievement(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".achievement-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".achievement-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   LUCIDE ICONS
===================================== */

function refreshIcons() {

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

refreshIcons();


/* =====================================
   PAGE NAVIGATION WITHOUT RELOADING
===================================== */

async function loadPage(url, push = true) {

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Page not found");
        }

        const html = await response.text();

        const parser = new DOMParser();

        const doc = parser.parseFromString(
            html, "text/html"
        );

        const newMain = doc.querySelector("main");

        const currentMain = document.querySelector("main");

        if (!newMain || !currentMain) {
            throw new Error("Main section not found");
        }

        currentMain.querySelectorAll("audio")
            .forEach(audio => audio.pause());

        currentMain.innerHTML = newMain.innerHTML;

        document.title = doc.title;

        if (push) {
            history.pushState({}, "", url);
        }

        document.querySelectorAll(".nav-links a")
            .forEach(link => {

                link.classList.toggle(
                    "active",
                    link.href === new URL(
                        url, location.href
                    ).href
                );

            });

        document.querySelector(".menu")
            ?.removeAttribute("open");

        refreshIcons();

toggleClock();

window.scrollTo(0, 0);
    } catch (error) {

        window.location.href = url;

    }
}


/* =====================================
   NAVIGATION CLICK
===================================== */

document.addEventListener("click", function(event) {

    const link = event.target.closest(
        ".nav-links a, .logo, .home-grid a, .hero a.btn"
    );

    if (
        link &&
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey
    ) {

        event.preventDefault();

        loadPage(link.href);
    }
});


/* =====================================
   BROWSER BACK & FORWARD BUTTON
===================================== */

window.addEventListener("popstate", function() {

    loadPage(location.href, false);

});