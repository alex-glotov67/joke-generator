import { useCallback, useState } from 'react';
import { fetchJoke } from '../api/jokeApi';
import type { Joke, JokeCategory } from '../types';

export function useJoke() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getJoke = useCallback(async (category: JokeCategory = 'Any') => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchJoke(category);
      setJoke(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { joke, isLoading, error, getJoke };
}
