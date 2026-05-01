import { memo } from 'react';
import type { Joke } from '../types';

interface JokeCardProps {
  joke: Joke;
}

export const JokeCard = memo(function JokeCard({ joke }: JokeCardProps) {
  return (
    <div className="joke-enter rounded-2xl border border-joke-yellow/20 bg-joke-card p-6 shadow-lg">
      <span className="mb-3 inline-block rounded-full bg-joke-yellow/10 px-3 py-1 text-xs font-semibold text-joke-yellow">
        {joke.category}
      </span>

      {joke.type === 'single' ? (
        <p className="text-lg leading-relaxed text-white">{joke.joke}</p>
      ) : (
        <div className="space-y-3">
          <p className="text-lg leading-relaxed text-white">{joke.setup}</p>
          <p className="text-lg font-semibold text-joke-yellow">{joke.delivery}</p>
        </div>
      )}
    </div>
  );
});
