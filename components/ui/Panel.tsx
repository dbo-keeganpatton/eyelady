type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Dark translucent fill behind content. */
  filled?: boolean;
};

/** Bordered, accent-colored frame used for media and text blocks. */
export default function Panel({ filled = false, className = "", children, ...rest }: PanelProps) {
  return (
    <div
      {...rest}
      className={`border border-accent/25 rounded-sm shadow-xl shadow-black/60 overflow-hidden transition-colors duration-300 hover:border-accent/50 ${
        filled ? "season-solid bg-black/40" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
