export type PokemonInfo = {
  name: string;
  level: number;
  health: number;
  damage: number;
  type: string[];
  picture: string;
};

// Define minimal types from the PokéAPI response
interface Stat {
  base_stat: number;
  stat: {
    name: string;
  };
}

interface TypeSlot {
  type: {
    name: string;
  };
}

interface Sprites {
  other?: {
    "official-artwork"?: {
      front_default?: string;
    };
  };
}

interface PokemonApiResponse {
  name: string;
  stats: Stat[];
  types: TypeSlot[];
  sprites: Sprites;
}

export const pokeloader = async (): Promise<PokemonInfo> => {
  const rand = Math.floor(Math.random() * 1025) + 1;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${rand}`);
  const data: PokemonApiResponse = await res.json();

  const health = data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 50;
  const damage = data.stats.find((s) => s.stat.name === "attack")?.base_stat ?? 10;
  const types = data.types.map((t) => t.type.name) ?? ["unknown"];
  const picture = data.sprites.other?.["official-artwork"]?.front_default ?? "";

  return {
    name: data.name,
    level: Math.floor(Math.random() * 100) + 1,
    health,
    damage,
    type: types,
    picture
  };
};
