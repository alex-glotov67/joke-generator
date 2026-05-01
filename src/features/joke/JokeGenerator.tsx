import { useState } from 'react';
import { CategoryPicker } from './components/CategoryPicker';
import { ErrorMessage } from './components/ErrorMessage';
import { GenerateButton } from './components/GenerateButton';
import { JokeCard } from './components/JokeCard';
import { useJoke } from './hooks/useJoke';
import type { JokeCategory } from './types';

export function JokeGenerator() {
  const [category, setCategory] = useState<JokeCategory>('Any');
  const { joke, isLoading, error, getJoke } = useJoke();

  return (
    <div className="flex min-h-screen flex-col items-center bg-joke-dark px-4 pt-24">
      <div className="w-full max-w-lg space-y-6 text-center">
        <div>
          <h1 className="mb-2 text-4xl font-bold text-white">
            😂 Joke Generator
          </h1>
          <p className="text-gray-400">Pick a category and get a random joke</p>
        </div>

        <CategoryPicker selected={category} onSelect={setCategory} />

        <GenerateButton onClick={() => getJoke(category)} isLoading={isLoading} />

        {/* Fixed-height zone so the page never jumps */}
        <div className="min-h-[180px]">
          {error && <ErrorMessage message={error} />}
          {joke && !isLoading && <JokeCard joke={joke} />}
        </div>
      </div>
    </div>
  );
}
