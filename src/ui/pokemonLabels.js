const typeTranslations = {
  normal: "Normal",
  fighting: "Lutador",
  flying: "Voador",
  poison: "Venenoso",
  ground: "Terrestre",
  rock: "Pedra",
  bug: "Inseto",
  ghost: "Fantasma",
  steel: "Aço",
  fire: "Fogo",
  water: "Água",
  grass: "Planta",
  electric: "Elétrico",
  psychic: "Psíquico",
  ice: "Gelo",
  dragon: "Dragão",
  dark: "Sombrio",
  fairy: "Fada",
};

const statTranslations = {
  hp: "PV",
  attack: "Ataque",
  defense: "Defesa",
  "special-attack": "Ataque Especial",
  "special-defense": "Defesa Especial",
  speed: "Velocidade",
};

function capitalizeWords(value) {
  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function formatPokemonName(name) {
  const specialNames = {
    "mr-mime": "Mr. Mime",
    "mime-jr": "Mime Jr.",
  };

  return specialNames[name] ?? capitalizeWords(name);
}

export function translatePokemonType(type) {
  return typeTranslations[type] ?? capitalizeWords(type);
}

export function translatePokemonStat(stat) {
  return statTranslations[stat] ?? capitalizeWords(stat);
}
