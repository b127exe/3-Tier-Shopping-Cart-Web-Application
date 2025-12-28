import { type ReactNode, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footerContent?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
  showCloseButton?: boolean;
  preventCloseOnOverlayClick?: boolean;
  className?: string;
  scrollable?: boolean;
  maxHeight?: string;
  closeOnEsc?: boolean;
  showHeader?: boolean;
  autoFocus?: boolean;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footerContent,
  size = "md",
  showCloseButton = true,
  preventCloseOnOverlayClick = false,
  className = "",
  scrollable = true,
  maxHeight = "90vh",
  closeOnEsc = true,
  showHeader = true,
  autoFocus = true,
}: ModalProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  const sizeClasses = {
    sm: "sm:max-w-sm",
    md: "sm:max-w-md",
    lg: "sm:max-w-lg",
    xl: "sm:max-w-xl",
    "2xl": "sm:max-w-2xl",
    "3xl": "sm:max-w-3xl",
    "4xl": "sm:max-w-4xl",
    full: "sm:max-w-[90vw]",
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!closeOnEsc) return;
    
    if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={onClose}
      modal={true}
    >
      <DialogContent
        className={cn(
          sizeClasses[size],
          "max-h-[90vh] overflow-y-auto",
          className
        )}
        onInteractOutside={(e) => {
          if (preventCloseOnOverlayClick) {
            e.preventDefault();
          }
        }}
        onKeyDown={handleKeyDown}
        onOpenAutoFocus={(e) => {
          if (!autoFocus) {
            e.preventDefault();
          }
        }}
        style={{ 
          maxHeight: maxHeight,
        }}
      >

        {/* Header - Fixed at top */}
        {showHeader && (title || description) && (
          <DialogHeader className="flex-shrink-0">
            {title && <DialogTitle className="pr-8">{title}</DialogTitle>}
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
        )}

        {/* Scrollable Content Area */}
        <div
          ref={contentRef}
          className={cn(
            "flex-1 overflow-y-auto",
            scrollable ? "py-4" : "py-0",
            !showHeader && "pt-4"
          )}
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'hsl(var(--muted)) transparent',
          }}
        >
          <div className={cn(
            "min-h-0",
            scrollable && "pr-2"
          )}>
            {children}
          </div>
        </div>

        {/* Footer - Fixed at bottom */}
        {footerContent && (
          <DialogFooter className="flex-shrink-0 pt-4 border-t">
            {footerContent}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;