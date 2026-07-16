import type { User } from "../types/pi.ts";
import Button from "./ui/Button";

interface HeaderProps {
  onSignIn: () => void;
  onSignOut: () => void;
  onSendTestNotification: () => void;
  user: User | null;
  isLoading?: boolean;
}

const Header = ({ user, onSignIn, onSignOut, onSendTestNotification, isLoading }: HeaderProps) => (
  <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-white px-4 py-4 backdrop-blur-md sm:px-6">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm font-semibold text-sky-300">Pi</div>
        <div className="min-w-0">
          {/* <p className="truncate text-lg font-semibold text-slate-900">Pi Bakery</p> */}
          <p className="truncate text-sm text-slate-500">A clean commerce gateway in the Pi ecosystem</p>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
        {user ? (
          <>
            <div className="flex w-full flex-col gap-2 rounded-3xl border border-slate-200/80 bg-slate-50/80 p-3 text-sm text-slate-700 sm:w-auto sm:flex-row sm:items-center sm:p-0 sm:border-0 sm:bg-transparent">
              <span className="max-w-full truncate">@{user.username}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onSignOut}
              disabled={isLoading}
              className="w-full rounded-full border-slate-700 px-3 py-2 text-sm sm:w-auto"
            >
              Sign out
            </Button>
            {user.roles.includes("core_team") && (
              <Button
                size="sm"
                onClick={onSendTestNotification}
                className="w-full rounded-full bg-sky-500 px-4 py-2 text-sm text-white hover:bg-sky-400 sm:w-auto"
              >
                <span className="hidden sm:inline">Send test notification</span>
                <span className="inline sm:hidden">Send test</span>
              </Button>
            )}
          </>
        ) : (
          <Button
            onClick={onSignIn}
            disabled={isLoading}
            className="w-full rounded-full px-4 py-2 text-sm sm:w-auto"
          >
            Sign in
          </Button>
        )}
      </div>
    </div>
  </header>
);

export default Header;