const types = [
  "normal",
  "fighting",
  "flying",
  "poison",
  "ground",
  "rock",
  "bug",
  "ghost",
  "steel",
  "fire",
  "water",
  "grass",
  "electric",
  "psychic",
  "ice",
  "dragon",
  "dark",
  "fairy",
  "stellar",
  "all",
];

const generateType = (types) => {
  return types
    .map((type) => `<span class="${type} type">${convertToTitle(type)}</span>`)
    .join("\n");
};

const generateImageContainer = ({ imageUrl, name }) => {
  return `
  <div class="image-container">
    <img
    src="${imageUrl}"
    alt="image of ${name}">
  </div>
  `;
};

const generateHeader = ({ name, types }) => {
  return `
  <div class="name-type">
    <span class="header">${convertToTitle(name)}</span>
    <div class="types">
     ${generateType(types)}
    </div>
  </div>
  `;
};

const generateStats = ({ stats }) => {
  return `
  <div class="stats">
    <div class="stat">
      <span class="left-hand-side">Weight</span>
      <span>${stats.weight}</span>
    </div>
    <div class="stat">
      <span class="left-hand-side">Base XP</span>
      <span>${stats.base_xp}</span>
    </div>
    <div class="stat">
      <span class="left-hand-side">HP</span>
      <span>${stats.hp}</span>
    </div>
    <div class="stat">
      <span class="left-hand-side">Attack</span>
      <span>${stats.attack}</span>
    </div>
    <div class="stat">
      <span class="left-hand-side">Defense</span>
      <span>${stats.defense}</span>
    </div>
    <div class="stat" id="last-stat">
      <span class="left-hand-side">Speed</span>
      <span>${stats.speed}</span>
    </div>
  </div>
  `;
};

const generateCards = (pokemon) => {
  return `
  <div class="card">
    ${generateImageContainer(pokemon)}

    <div style="overflow: scroll">
      ${generateHeader(pokemon)}

      ${generateStats(pokemon)}
    </div>
  </div>`;
};

const convertToTitle = (name) => name[0].toUpperCase() + name.slice(1);

const leftBar = (fileType) => {
  return `
     <div class="left-bar">
     <a href="../index.html" id="all">All</a>
      ${
    types.map((type) => {
      if (type === "all") return "";

      const selector = `id="${type}" ` +
        (type === fileType ? `class="${fileType}" style="color:white;" ` : "");

      return `<a href="../pages/${type}_pokemons.html" ${selector}>${
        convertToTitle(type)
      }</a>`;
    }).join("\n")
  }
    </div>
`;
};

const createBars = (cards, type) => {
  return `
  <html>

    <head>
      <title>Pokedex</title>
      <link rel="stylesheet" href="../css/style.css">
      <link rel="stylesheet" href="../css/colors.css">
      <link rel="stylesheet" href="../css/background.css">
    </head>

    <body>
      <div class="page">
        ${leftBar(type)}

        <div class="right-bar"> 
          <div class="pokei-cards">
            ${cards.join("\n")}
          </div>
        </div>
      </div>
    </body>

  `;
};

const createPage = async (type) => {
  const fileName = `./jsons/${type}_pokemons.json`;
  const content = await Deno.readTextFile(fileName);
  const pokemons = JSON.parse(content);
  const cards = pokemons.map(generateCards);
  return createBars(cards, type);
};

const createHtmlFiles = async (types) => {
  for await (const type of types) {
    const content = await createPage(type);
    await Deno.writeTextFile(`../pages/${type}_pokemons.html`, content, {
      create: true,
    });
  }
};

await createHtmlFiles(types);
