export type PokemonInfo = {
  name: string;
  level: number;
  health: number;
  damage: number;
  type: string[];
  picture: string;
};

export const pokeloader = async (): Promise<PokemonInfo> => {
  const rand = Math.floor(Math.random() * 1025) + 1;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${rand}`);
  const data = await res.json();

  return {
    name: data.name,
    level: Math.floor(Math.random() * 100) + 1,
    health: data.stats.find((s: any) => s.stat.name === "hp").base_stat,
    damage: data.stats.find((s: any) => s.stat.name === "attack").base_stat,
    type: data.types.map((t: any) => t.type.name),
    picture: data.sprites.other["official-artwork"].front_default
  };
};
