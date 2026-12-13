export default function TerminalSection({ id, directory, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="w-full p-8 lg:p-12 lg:pt-18">
      <h2 id={`${id}-heading`} className="text-primary font-mono tracking-widest">
        $ ls <span className="text-foreground">{directory}/</span>
        <span aria-hidden="true" className="animate-pulse">_</span>
      </h2>
      <div className="max-w-5xl mx-auto mt-8">{children}</div>
    </section>
  );
}
