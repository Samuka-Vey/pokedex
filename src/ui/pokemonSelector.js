import { translatePokemonType } from "./pokemonLabels.js";

const selector = document.getElementById('type-select');

export function populateTypeSelector(types) {
    types.forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = translatePokemonType(type);
        selector.appendChild(option);
    });
}