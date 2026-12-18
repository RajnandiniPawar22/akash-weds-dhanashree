
// Wedding Date: 24 January 2027
// Wedding Time: 11:50 AM

const weddingDate = new Date("2027-01-24T11:50:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;

    if (difference <= 0) {
        document.getElementById("countdown").innerHTML =
            "<h2>शुभविवाह सोहळा सुरू झाला आहे!</h2>";
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// Update immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);



function openInvitation() {

    const welcome = document.getElementById("welcomeScreen");
    const music = document.getElementById("weddingMusic");

    welcome.classList.add("hide");

    music.play().catch(function(error) {
        console.log("Music could not start:", error);
    });

}


// SCROLL REVEAL ANIMATION

const revealSections = document.querySelectorAll(
    ".events-intro, .event-section, .countdown-section, .venue-section, .footer"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealSections.forEach(function(section) {
    observer.observe(section);
});

function toggleMusic() {

    const music = document.getElementById("weddingMusic");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play();
        button.innerText = "♫ संगीत बंद करा";
    } else {
        music.pause();
        button.innerText = "♫ संगीत सुरू करा";
    }

}

