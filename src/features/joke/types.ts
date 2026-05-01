export type JokeCategory = 'Any' | 'Programming' | 'Misc' | 'Pun' | 'Spooky' | 'Christmas';

export interface SingleJoke {
  type: 'single';
  joke: string;
  category: string;
  id: number;
}

export interface TwoPartJoke {
  type: 'twopart';
  setup: string;
  delivery: string;
  category: string;
  id: number;
}

export type Joke = SingleJoke | TwoPartJoke;

export interface JokeApiResponse {
  error: boolean;
  category: string;
  type: 'single' | 'twopart';
  joke?: string;
  setup?: string;
  delivery?: string;
  flags: Record<string, boolean>;
  id: number;
  safe: boolean;
  lang: string;
}
