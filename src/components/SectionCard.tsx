import type { ReactNode } from "react";

interface SectionCardProps {
  icon: string;
  title: string;
  subtitle: string;
  action: ReactNode;
}

const SectionCard = ({ icon, title, subtitle, action }: SectionCardProps) => (
  <div className="grid gap-4 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-5 shadow-xl shadow-slate-950/20 md:grid-cols-[auto_1fr_auto] md:items-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-500/10 text-2xl text-sky-300">{icon}</div>
    <div className="min-w-0">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-400">{subtitle}</p>
    </div>
    <div className="flex items-center justify-end">{action}</div>
  </div>
);

export default SectionCard;
