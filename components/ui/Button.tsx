export default function Button({
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={`py-2 px-4 font-mono text-sm border border-accent/30 rounded-sm bg-accent/5 text-accent/90 hover:bg-accent/15 hover:border-accent/60 hover:text-accent transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    />
  );
}
