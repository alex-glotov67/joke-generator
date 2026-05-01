import type { Joke, JokeApiResponse, JokeCategory } from '../types';

const BASE_URL = 'https://v2.jokeapi.dev/joke';

export async function fetchJoke(category: JokeCategory = 'Any'): Promise<Joke> {
  const url = `${BASE_URL}/${category}?safe-mode`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch joke (${response.status})`);
  }

  const data: JokeApiResponse = await response.json();

  if (data.error) {
    throw new Error('JokeAPI returned an error');
  }

  if (data.type === 'single') {
    return {
      type: 'single',
      joke: data.joke!,
      category: data.category,
      id: data.id,
    };
  }

  return {
    type: 'twopart',
    setup: data.setup!,
    delivery: data.delivery!,
    category: data.category,
    id: data.id,
  };
}
