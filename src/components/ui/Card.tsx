import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

const Card = ({ title, description, children, className = "" }: CardProps) => (
  <section className={`rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-glow ${className}`}>
    {title && (
      <div className="mb-6 space-y-3">
        <div className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-400">Pi Ecosystem</div>
        <h2 className="text-3xl font-semibold text-white">{title}</h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-7 text-slate-400">{description}</p>
        ) : null}
      </div>
    )}
    {children}
  </section>
);

export default Card;
