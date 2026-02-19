const statAccumulator = (stats, { base_stat, stat }) => {
  const { name } = stat;
  stats[name] = base_stat;
  return stats;
};

const combineStats = (stats, base_xp, weight) => {
  const summarizedStats = stats
    .reduce(statAccumulator, {});
  summarizedStats["base_xp"] = base_xp;
  summarizedStats["weight"] = weight;
  return summarizedStats;
};

export const generatePokeInfo = async ({ name, url }) => {
  const response = await fetch(url);
  const { stats, weight, base_experience, types, sprites } = await response
    .json();
  const imageUrl = sprites.other["official-artwork"]["front_default"];
  const combinedStats = combineStats(stats, base_experience, weight);
  const pokemonType = types.map(({ type }) => type.name);
  return { name, imageUrl, stats: combinedStats, types: pokemonType };
};

