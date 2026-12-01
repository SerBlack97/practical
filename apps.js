//pokemon array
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

//binder creation
let binder = [];

//references from HTML
const typeSelect = document.getElementById("types");
const packButton = document.querySelector(".openpack");
const clearButton = document.querySelector(".clearbinder");
const cardPullD = document.querySelector(".cardpull");
const availableCard = document.querySelector(".availablecards");
const myCards = document.querySelector(".mycards");
const valueDisplay = document.getElementById("typevalue");

//create cards from pokemon array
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

//display value and count based on selected filter
function updateValue(cardList) {
    const count = cardList.length;
    const total = cardList.reduce((sum, card) => sum + Number(card.price), 0);
    
    valueDisplay.textContent = `Showing ${count} cards worth $${total} total`;
}

//display selected filter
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

//function for randomized card pull
packButton.addEventListener("click", () => {
    const random = Math.floor(Math.random() * pokemon.length);
    const pulled = pokemon[random];

    binder.push(pulled);
    cardPullD.innerHTML = 
    `<p>you've opened ${pulled.name} and its worth $${pulled.price}!</p>`;

    renderCards(binder, myCards);   
});

//function to reset binder
clearButton.addEventListener("click", () => {
    binder = [];
    cardPullD.innerHTML = "";
    renderCards(binder, myCards);
});

//run card function
renderCards(pokemon, availableCard);
