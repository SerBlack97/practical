const pokemon = [
  {
    name: "Emberfox",
    type: "fire",
    price: "2"  
  },
  {
    name: "Blazehorn",
    type: "fire",
    price: "40"  
  },
  {
    name: "Tidepup",
    type: "water",
    price: "3"  
  },
  {
    name: "Coralynx",
    type: "water",
    price: "12"  
  },
  {
    name: "Sproutle",
    type: "grass",
    price: "1"  
  },
  {
    name: "Thornback",
    type: "grass",
    price: "10"
  },
  {
    name: "Voltmouse",
    type: "electric",
    price: "4"  
  },
  {
    name: "Stormwing",
    type: "electric",
    price: "50"  
  }
];

let binder = [];

const typeSelect = document.getElementById("types");
const packButton = document.querySelector(".openpack");
const clearButton = document.querySelector(".clearbinder");
const cardPullD = document.querySelector(".cardpull");
const availableCard = document.querySelector(".availablecards");
const myCards = document.querySelector(".mycards");
const valueDisplay = document.getElementById("typevalue");

function renderCards(cardList, container) {
    container.innerHTML = "";
    cardList.forEach(card => {
        const cardEle = document.createElement("div");
        cardEle.classList.add("card", card.type);
        cardEle.innerHTML = `
        <h3>${card.name}</h3>
        <p>${card.type}</p>
        <p>$${card.price}</p>
        `;
        container.appendChild(cardEle);
    });
}

function updateValue(cardList) {
    const count = cardList.length;
    const total = cardList.reduce((sum, card) => sum + Number(card.price), 0);
    
    valueDisplay.textContent = `Showing ${count} cards worth $${total} total`;
}

typeSelect.addEventListener("change", () => {
    const selected = typeSelect.value;
    if (selected === "all") {
        renderCards(pokemon, availableCard);
        updateValue(pokemon);
    } else {
        const filtered = pokemon.filter(card => card.type === selected);
        renderCards(filtered, availableCard);
        updateValue(filtered);
    }
});

packButton.addEventListener("click", () => {
    const random = Math.floor(Math.random() * pokemon.length);
    const pulled = pokemon[random];

    binder.push(pulled);
    cardPullD.innerHTML = 
    `<p>you've opened ${pulled.name} and its worth $${pulled.price}!</p>`;

    renderCards(binder, myCards);   
});

clearButton.addEventListener("click", () => {
    binder = [];
    cardPullD.innerHTML = "";
    renderCards(binder, myCards);
});

renderCards(pokemon, availableCard);
