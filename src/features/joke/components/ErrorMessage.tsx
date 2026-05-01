interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="rounded-xl bg-red-900/30 px-4 py-3 text-center text-sm text-red-400">
      {message}
    </div>
  );
}
