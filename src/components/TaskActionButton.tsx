import { useEffect, useMemo, useState } from "react";
import Button from "./ui/Button";
import { formatMinutesSeconds } from "../utils/time.ts";

type TaskActionButtonProps = {
  cooldownMs: number;
  storageKey: string;
  onTap: () => void;
  tapLabel: string;
  refreshLabel: string;
  unlockInLabel: (countdown: string) => string;
};

const TaskActionButton = ({
  cooldownMs,
  storageKey,
  onTap,
  tapLabel,
  refreshLabel,
  unlockInLabel,
}: TaskActionButtonProps) => {
  const [cooldownUntil, setCooldownUntil] = useState<number | null>(() => {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return null;
    const value = Number(stored);
    return value > Date.now() ? value : null;
  });
  const [nowMs, setNowMs] = useState(() => Date.now());

  const remainingMs = useMemo(() => (cooldownUntil ? cooldownUntil - nowMs : 0), [cooldownUntil, nowMs]);

  useEffect(() => {
    if (!cooldownUntil || remainingMs <= 0) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [cooldownUntil, remainingMs]);

  const handleTap = () => {
    onTap();
    const until = Date.now() + cooldownMs;
    localStorage.setItem(storageKey, String(until));
    setCooldownUntil(until);
    setNowMs(Date.now());
  };

  const handleRefresh = () => {
    localStorage.removeItem(storageKey);
    setCooldownUntil(null);
  };

  if (!cooldownUntil) {
    return (
      <Button
        onClick={handleTap}
        className="min-w-[7rem] rounded-full bg-sky-500 px-4 py-2 text-sm text-white hover:bg-sky-400"
      >
        {tapLabel}
      </Button>
    );
  }

  if (remainingMs > 0) {
    return (
      <Button
        disabled
        className="min-w-[8rem] rounded-full bg-slate-700 px-4 py-2 text-sm text-slate-200"
      >
        {unlockInLabel(formatMinutesSeconds(remainingMs))}
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={handleRefresh}
      className="min-w-[7rem] rounded-full px-4 py-2 text-sm"
    >
      {refreshLabel}
    </Button>
  );
};

export default TaskActionButton;
