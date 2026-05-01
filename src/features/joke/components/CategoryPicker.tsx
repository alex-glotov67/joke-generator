import type { JokeCategory } from '../types';

const CATEGORIES: JokeCategory[] = ['Any', 'Programming', 'Misc', 'Pun', 'Spooky', 'Christmas'];

interface CategoryPickerProps {
  selected: JokeCategory;
  onSelect: (category: JokeCategory) => void;
}

export function CategoryPicker({ selected, onSelect }: CategoryPickerProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            selected === cat
              ? 'bg-joke-yellow text-joke-dark shadow-md'
              : 'bg-joke-accent/50 text-gray-300 hover:bg-joke-accent hover:text-white'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
