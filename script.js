let announcements;
let works;

let year = /** @type {HTMLSpanElement} */ (document.getElementById("year"));
year.innerHTML = new Date().getFullYear().toString();

fetch("announcements.json")
    .then((result) => result.text())
    .then((text) => {
        announcements = JSON.parse(text);

        for (let i = 0; i < announcements.length; i++) {
            let card = document.createElement("div");
            card.innerHTML = `<img src="${announcements[i].image}" alt="${announcements[i].alt}"><div><h1>${announcements[i].date}</h1>${announcements[i].content}</div>`;
            card.classList += "card";
            let announcementsDiv = /** @type {HTMLDivElement} */ (
                document.getElementById("announcements")
            );
            announcementsDiv.appendChild(card);
        }
    });
