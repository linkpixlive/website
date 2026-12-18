import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

interface DialogShellProps {
  isOpen: boolean;
  onClose: () => void;
  popupClassName?: string;
  children: ReactNode;
}

/** Casca compartilhada dos diálogos: portal, backdrop, scroll e popup. */
export function DialogShell({
  isOpen,
  onClose,
  popupClassName = "",
  children,
}: DialogShellProps) {
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 animate-fade-in" />

        <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <Dialog.Popup
              className={`relative w-full rounded-[24px] bg-card border border-ink/10 text-left shadow-modal animate-pop-in sm:my-8 max-h-[90vh] overflow-y-auto ${popupClassName}`}
            >
              {children}
            </Dialog.Popup>
          </div>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
