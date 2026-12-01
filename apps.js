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

function renderCards(cardList, container) {
    container.innerHTML = "";
    cardList.forEach(card => {
        const cardEle = document.createElement("div");
        cardEle.classList.add("card", card.type);
        cardEle.innerHTML = `
        <h3>${card.name}</h3>
        <p>Type: ${card.type}</p>
        <p>Price: $${card.price}</p>
        `;
        container.appendChild(cardEle);
    });
}

typeSelect.addEventListener("change", () => {
    const selected = typeSelect.value;
    if (selected === "all") {
        renderCards(pokemon, availableCard);
    } else {
        const filtered = pokemon.filter(card => card.type === selected);
        renderCards(filtered, availableCard);
    }
});

packButton.addEventListener("click", () => {
    const random = Math.floor(Math.random() * pokemon.length);
    const pulled = pokemon[random];

    binder.push(pulled);
   cardPullD.innerHTML = `
        <div class="card ${pulled.type}">
            <h3>${pulled.name}</h3>
            <p>Value: $${pulled.price}</p>
        </div>
    `;
});

clearButton.addEventListener("click", () => {
    binder = [];
    cardPullD.innerHTML = "";
    renderCards(binder, myCards);
});

renderCards(pokemon, availableCard);
