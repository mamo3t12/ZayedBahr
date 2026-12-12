
const fishTypes = [
    { name: "بلطي", emoji: "🐟" },
    { name: "بوري", emoji: "🐠" },
    { name: "استاكوزا", emoji: "🦞" },
    { name: "كابوريا", emoji: "🦀" },
    { name: "جندوفلي", emoji: "🐚" },
    { name: "قاروس", emoji: "🐟" },
    { name: "دينيس", emoji: "🐠" },
    { name: "وقار", emoji: "🐟" },
    { name: "مرجان", emoji: "🐠" },
    { name: "باريوني", emoji: "🐟" },
    { name: "سلمون", emoji: "🐟" },
    { name: "سبيط", emoji: "🦑" },
    { name: "شعور", emoji: "🐠" },
    { name: "قشر بياض", emoji: "🐟" },
    { name: "لوت", emoji: "🐟" },
    { name: "سهليه", emoji: "🐠" },
    { name: "موسي", emoji: "🐟" },
    { name: "جمبري", emoji: "🦐" }
];

const fishGrid = document.getElementById("fishGrid");
const selectedFishContainer = document.getElementById("selectedFish");
const selectionCount = document.getElementById("selectionCount");
const clearButton = document.getElementById("clearSelection");

let selectedFish = [];

function renderFishMarket() {
    fishGrid.innerHTML = "";

    fishTypes.forEach((fish) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "fish-card";
        card.setAttribute("aria-pressed", "false");

        const emoji = document.createElement("span");
        emoji.className = "fish-emoji";
        emoji.textContent = fish.emoji;

        const name = document.createElement("h3");
        name.textContent = fish.name;

        const description = document.createElement("p");
        description.textContent = "حسب سعر اليوم";

        card.append(emoji, name, description);

        card.addEventListener("click", () => {
            toggleFish(fish.name, card);
        });

        fishGrid.appendChild(card);
    });
}

function toggleFish(fishName, card) {
    const index = selectedFish.indexOf(fishName);

    if (index === -1) {
        selectedFish.push(fishName);
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
    } else {
        selectedFish.splice(index, 1);
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    }

    updateSelection();
}

function updateSelection() {
    selectedFishContainer.innerHTML = "";

    selectionCount.textContent = selectedFish.length;

    if (selectedFish.length === 0) {
        selectedFishContainer.textContent =
            "لسه مفيش اختيارات.. اختار سمكتك من السوق!";
        return;
    }

    selectedFish.forEach((fishName) => {
        const item = document.createElement("span");
        item.className = "selected-item";
        item.textContent = "🐟 " + fishName;

        selectedFishContainer.appendChild(item);
    });
}

clearButton.addEventListener("click", () => {
    selectedFish = [];

    document.querySelectorAll(".fish-card").forEach((card) => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    updateSelection();
});

renderFishMarket();
updateSelection();
