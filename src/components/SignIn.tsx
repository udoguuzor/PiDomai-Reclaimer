import Button from "./ui/Button";

interface SignInProps {
  onSignIn: () => void;
  onModalClose: () => void;
  disabled?: boolean;
}

const SignIn = ({ onSignIn, onModalClose, disabled }: SignInProps) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
    <div className="w-full max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-glow">
      <div className="mb-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">Authentication required</p>
        <h2 className="mt-4 text-2xl font-semibold text-white">Sign in to continue</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Connect with your Pi account to unlock purchases and engagement features.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button onClick={onSignIn} disabled={disabled} className="w-full sm:w-auto">
          Sign in
        </Button>
        <button
          onClick={onModalClose}
          className="w-full rounded-full border border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
        >
          Close
        </button>
      </div>
    </div>
  </div>
);

export default SignIn;
