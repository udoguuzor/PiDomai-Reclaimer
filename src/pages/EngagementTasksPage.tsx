import Button from "../components/ui/Button";
import TaskActionButton from "../components/TaskActionButton.tsx";
import SectionCard from "../components/SectionCard";
import { redirectToLaunchpad } from "../utils/redirectToLaunchpad.ts";

const COOLDOWN_DURATION_MS = 5 * 60 * 1000;

const EngagementTasksPage = () => {
  const onBackToLaunchpad = () => {
    redirectToLaunchpad();
  };

  const onTapTask = () => {
    console.log("Engagement task tapped");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <section className="mb-8 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-glow">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Engagement criteria</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">Pi ecosystem activity center</h1>
            <p className="max-w-3xl text-base leading-7 text-slate-400">
              Engagement is measured by smooth, intentional interactions. This page shows how Pi apps can guide users toward meaningful actions within the experience.
            </p>
            <p className="max-w-3xl text-sm leading-7 text-slate-500">
              Use these tasks as a prototype for future activity flows, with lightweight state and clean component structure.
            </p>
          </div>
        </section>

        <div className="grid gap-5">
          <SectionCard
            icon="⇩"
            title="Tap the Button"
            subtitle="Complete this activity to earn engagement points."
            action={
              <TaskActionButton
                cooldownMs={COOLDOWN_DURATION_MS}
                storageKey="engagement_task_tap_cooldown"
                onTap={onTapTask}
                tapLabel="Tap"
                refreshLabel="Refresh"
                unlockInLabel={(countdown) => `Unlock ${countdown}`}
              />
            }
          />

          <SectionCard
            icon="✚"
            title="Tap the New Button"
            subtitle="A second action to demonstrate multi-step engagement flow."
            action={
              <TaskActionButton
                cooldownMs={COOLDOWN_DURATION_MS}
                storageKey="engagement_task_new_button_cooldown"
                onTap={onTapTask}
                tapLabel="Tap"
                refreshLabel="Refresh"
                unlockInLabel={(countdown) => `Unlock ${countdown}`}
              />
            }
          />
        </div>
      </main>

      <div className="sticky bottom-0 z-20 border-t border-slate-800/60 bg-slate-950/95 px-6 py-5 backdrop-blur-md sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Button onClick={onBackToLaunchpad} className="w-full rounded-full px-6 py-3 text-base">
            Return to Launchpad
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EngagementTasksPage;
