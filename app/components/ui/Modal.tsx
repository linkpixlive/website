import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { DialogShell } from "./DialogShell";
import { Icon } from "./Icon";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizeStyles = {
  sm: "sm:max-w-[420px]",
  md: "sm:max-w-[560px]",
  lg: "sm:max-w-[720px]",
};

export function Modal({ isOpen, onClose, title, children, size = "md" }: ModalProps) {
  return (
    <DialogShell
      isOpen={isOpen}
      onClose={onClose}
      popupClassName={`p-5 sm:p-6 ${sizeStyles[size]}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <Dialog.Title
          render={<h3 />}
          className="text-[20px] font-semibold tracking-[-1px] text-ink"
        >
          {title}
        </Dialog.Title>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1.5 text-muted hover:bg-ink/5 hover:text-ink transition-colors duration-150 outline-none cursor-pointer active:scale-95"
        >
          <Icon name="close-circle" size={20} strokeWidth={2} />
        </button>
      </div>

      {/* Body */}
      <div className="w-full">{children}</div>
    </DialogShell>
  );
}
