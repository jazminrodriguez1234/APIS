const pokemons = [
    { name: "Bulbasaur", id: 1 },
    { name: "Ivysaur", id: 2 },
    { name: "Venusaur", id: 3 },
    { name: "Charmander", id: 4 },
    { name: "Charmeleon", id: 5 },
    { name: "Charizard", id: 6 }
  ];
  
  function loadPokemons(list = pokemons) {
    const container = document.getElementById("pokemon-list");
    container.innerHTML = "";
  
    list.forEach(pokemon => {
      const card = document.createElement("div");
      card.className = "pokemon-card";
      card.innerHTML = `
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${pokemon.name}">
        <h3>${pokemon.name}</h3>
      `;
      container.appendChild(card);
    });
  }
  
  function searchPokemon() {
    const query = document.getElementById("search").value.toLowerCase();
    const filtered = pokemons.filter(p =>
      p.name.toLowerCase().includes(query) || p.id.toString() === query
    );
    loadPokemons(filtered);
  }
  
  window.onload = loadPokemons;
  