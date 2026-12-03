import {
  formatPokemonName,
  translatePokemonStat,
  translatePokemonType,
} from "./pokemonLabels.js";

const modal = document.querySelector("#pokemon-modal");
const title = document.querySelector("#modal-title");
const subtitle = document.querySelector("#modal-subtitle");
const content = document.querySelector("#modal-content");
const closeButton = document.querySelector("#modal-close");

export function renderPokemonModal(pokemon) {
  title.textContent = formatPokemonName(pokemon.name);
  subtitle.textContent = `Nº ${pokemon.id}`;

  console.log(pokemon.id);

  const image = document.createElement("img");
  image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${pokemon.id}.gif`;

  image.onerror = () => {
    image.onerror = null;

    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemon.id}.png`;

    image.onerror = () => {
      image.onerror = null;

      image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
      image.onerror = () => {
        image.onerror = null;
        image.remove();
      };
    };
  };
  image.alt = formatPokemonName(pokemon.name);
  image.className = "mx-auto h-32 w-32 object-contain";
  image.style.imageRendering = "pixelated";

  const types = document.createElement("p");
  types.className = "text-center capitalize text-indigo-300";
  types.textContent = pokemon.types
    .map((item) => translatePokemonType(item.type.name))
    .join(" / ");

  const height = document.createElement("p");
  height.textContent = `Altura: ${pokemon.height / 10} m`;

  const weight = document.createElement("p");
  weight.textContent = `Peso: ${pokemon.weight / 10} kg`;

  const abilitiesTitle = document.createElement("h3");
  abilitiesTitle.textContent = "Habilidades";
  abilitiesTitle.className = "mb-2 mt-4 text-lg font-bold";

  const abilities = document.createElement("ul");
  abilities.className = "space-y-2";

  pokemon.abilities.forEach((item) => {
    const ability = document.createElement("li");
    ability.className = "rounded-lg bg-slate-800 p-2 capitalize";
    ability.textContent = item.ability.name.replaceAll("-", " ");

    if (item.is_hidden) {
      ability.textContent += " (Oculta)";
    }

    abilities.appendChild(ability);
  });

  const statsTitle = document.createElement("h3");
  statsTitle.textContent = "Atributos";
  statsTitle.className = "mb-2 mt-4 text-lg font-bold";

  const stats = document.createElement("ul");
  stats.className = "space-y-2";

  pokemon.stats.forEach((item) => {
    const stat = document.createElement("li");
    stat.className = `
            flex justify-between rounded-lg
            bg-slate-800 p-2
        `;

    const name = document.createElement("span");
    name.textContent = translatePokemonStat(item.stat.name);

    const value = document.createElement("span");
    value.textContent = item.base_stat;

    stat.append(name, value);
    stats.appendChild(stat);
  });

  content.replaceChildren(
    image,
    types,
    height,
    weight,
    abilitiesTitle,
    abilities,
    statsTitle,
    stats,
  );

  modal.showModal();
}

export function closePokemonModal() {
  modal.close();
}

export function setupPokemonModal() {
  closeButton.addEventListener("click", closePokemonModal);
}
