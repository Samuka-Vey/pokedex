import { createPokemonCard } from "./pokemonCard.js";

import {
    renderPokemonModal,
    setupPokemonModal,
} from "./pokemonModal.js";

import { populateTypeSelector } from "./pokemonSelector.js";

const pokemonList = document.querySelector("#pokemon-list");
const pokemonStatus = document.querySelector("#pokemon-status");

export function renderPokemonList(pokemons) {
    const cards = pokemons.map(createPokemonCard);

    pokemonStatus.textContent = "";
    pokemonList.replaceChildren(...cards);
}

export function pokemonSelector(pokemonService) {
    return pokemonService.getByType().then((types) => {
        populateTypeSelector(types);
    });
}

export function renderPokemonDetails(pokemon) {
    renderPokemonModal(pokemon);
}

export function initRenderer() {
    setupPokemonModal();
}

export function renderLoading() {
    pokemonList.textContent = "Carregando Pokémon...";
    pokemonStatus.textContent = "Carregando Pokémon...";
}

export function renderError(message) {
    pokemonList.replaceChildren();
    pokemonStatus.textContent = message;

    const errorMessage = document.createElement("p");
    errorMessage.textContent = message;

    pokemonList.appendChild(errorMessage);
}

export function renderEmpty() {
    pokemonList.textContent = "Nenhum Pokémon encontrado.";
    pokemonStatus.textContent = "Nenhum Pokémon encontrado.";
}