import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Link, useNavigate } from "react-router";
import { DialogShell } from "~/components/ui/DialogShell";
import { Icon } from "~/components/ui/Icon";

interface AuthModalProps {
  title: string;
  lede?: ReactNode;
  aside?: { to: string; label: string };
  children: ReactNode;
}

export function AuthModal({ title, lede, aside, children }: AuthModalProps) {
  const navigate = useNavigate();
  const close = () => navigate("/", { replace: true });

  return (
    <DialogShell
      isOpen
      onClose={close}
      popupClassName="p-6 sm:max-w-[420px] sm:p-8"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Fechar"
        className="absolute right-4 top-4 rounded-full p-1.5 text-muted hover:bg-ink/5 hover:text-ink transition-colors duration-150 outline-none cursor-pointer active:scale-95"
      >
        <Icon name="close-circle" size={20} strokeWidth={2} />
      </button>

      <Dialog.Title
        render={<h1 />}
        className="pr-10 text-[28px] font-semibold leading-[1.1] tracking-[-1.1px] text-ink"
      >
        {title}
      </Dialog.Title>

      {lede && (
        <p className="mt-2 text-[15px] font-medium leading-[22px] tracking-[-0.5px] text-ink/40">
          {lede}
        </p>
      )}

      <div className="mt-6">{children}</div>

      {aside && (
        <p className="mt-5 text-center text-[13px] font-medium text-ink/50">
          <Link
            to={aside.to}
            className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-ink/60"
          >
            {aside.label}
          </Link>
        </p>
      )}
    </DialogShell>
  );
}
