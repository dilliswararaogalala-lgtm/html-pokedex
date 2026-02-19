import { generatePokeInfo } from "../create_pokemon_info.js";

const types = [
  { name: "normal", url: "https://pokeapi.co/api/v2/type/1/" },
  { name: "fighting", url: "https://pokeapi.co/api/v2/type/2/" },
  { name: "flying", url: "https://pokeapi.co/api/v2/type/3/" },
  { name: "poison", url: "https://pokeapi.co/api/v2/type/4/" },
  { name: "ground", url: "https://pokeapi.co/api/v2/type/5/" },
  { name: "rock", url: "https://pokeapi.co/api/v2/type/6/" },
  { name: "bug", url: "https://pokeapi.co/api/v2/type/7/" },
  { name: "ghost", url: "https://pokeapi.co/api/v2/type/8/" },
  { name: "steel", url: "https://pokeapi.co/api/v2/type/9/" },
  { name: "fire", url: "https://pokeapi.co/api/v2/type/10/" },
  { name: "water", url: "https://pokeapi.co/api/v2/type/11/" },
  { name: "grass", url: "https://pokeapi.co/api/v2/type/12/" },
  { name: "electric", url: "https://pokeapi.co/api/v2/type/13/" },
  { name: "psychic", url: "https://pokeapi.co/api/v2/type/14/" },
  { name: "ice", url: "https://pokeapi.co/api/v2/type/15/" },
  { name: "dragon", url: "https://pokeapi.co/api/v2/type/16/" },
  { name: "dark", url: "https://pokeapi.co/api/v2/type/17/" },
  { name: "fairy", url: "https://pokeapi.co/api/v2/type/18/" },
  { name: "stellar", url: "https://pokeapi.co/api/v2/type/19/" },
];

const extractPokemons = (pokemons) => {
  return pokemons.map(({ pokemon }) => pokemon);
};

const generatePokemonTypeInfo = async ({ url }) => {
  const response = await fetch(url);
  const { pokemon } = await response.json();
  return await Promise.all(extractPokemons(pokemon).map(generatePokeInfo));
};

const writePokemonsToJson = async (types) => {
  for await (const type of types) {
    const pokemons = await generatePokemonTypeInfo(type);
    await Deno.writeTextFile(
      `./jsons/${type.name}_pokemons.json`,
      JSON.stringify(pokemons),
      { create: true },
    );
  }
};

const writeGeneralPokemons = async (url) => {
  const response = await fetch(url);
  const { results } = await response.json();
  const pokemons = await Promise.all(results.map(generatePokeInfo));
  console.log(pokemons);
  await Deno.writeTextFile(
    `./jsons/all_pokemons.json`,
    JSON.stringify(pokemons),
    { create: true },
  );
};

await writePokemonsToJson(types);
await writeGeneralPokemons("https://pokeapi.co/api/v2/pokemon?limit=1350");
