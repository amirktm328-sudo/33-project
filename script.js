
let sports = document.querySelectorAll(".sport");
let username = document.querySelector("#username");
let addBtn = document.querySelector("#addBtn");
let participants = document.querySelector("#participants");

let selectedSport = "";

sports.forEach(function(sport) {
    sport.addEventListener("click", function() {

        sports.forEach(function(item) {
            item.classList.remove("active");
        });

        sport.classList.add("active");

        selectedSport = sport.dataset.sport;
    });
});

addBtn.addEventListener("click", function() {

    let name = username.value.trim();

    if (name === "" || selectedSport === "") {
        alert("Please enter your name and choose a sport!");
        return;
    }

    let card = document.createElement("div");
    card.classList.add("player-card");

    let info = document.createElement("div");

    let title = document.createElement("h3");
    title.textContent = selectedSport;

    let playerName = document.createElement("p");
    playerName.textContent = name;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("delete-btn");

    info.append(title, playerName);
    card.append(info, deleteBtn);

    participants.append(card);

    deleteBtn.addEventListener("click", function() {
        card.remove();

        if (participants.children.length === 0) {
            participants.innerHTML = '<p class="empty">Be the first to join!</p>';
        }
    });

    let empty = document.querySelector(".empty");

    if (empty) {
        empty.remove();
    }

    username.value = "";
    selectedSport = "";

    sports.forEach(function(sport) {
        sport.classList.remove("active");
    });

});
