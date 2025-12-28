import { type ReactNode, useEffect } from "react";
import Modal from "./modal";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  onSubmit?: (e?: React.FormEvent) => void;
  submitLabel?: string;
  cancelLabel?: string;
  isSubmitting?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  showFooter?: boolean;
  customFooter?: ReactNode;
  scrollable?: boolean;
  maxHeight?: string;
  className?: string;
  formClassName?: string;
  hideCloseButton?: boolean;
}

const FormModal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  onSubmit,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  isSubmitting = false,
  disabled = false,
  size = "md",
  showFooter = true,
  customFooter,
  scrollable = true,
  maxHeight = "85vh",
  className = "",
  formClassName = "",
  hideCloseButton = false,
}: FormModalProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    }
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const footerContent = customFooter || (
    <>
      <Button 
        type="button" 
        variant="outline" 
        onClick={onClose} 
        disabled={isSubmitting}
        className="min-w-[80px]"
      >
        {cancelLabel}
      </Button>
      <Button
        type="submit"
        disabled={disabled || isSubmitting}
        className="min-w-[80px]"
        onClick={(e) => handleSubmit(e)}
      >
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {submitLabel}
      </Button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      description={description}
      size={size}
      footerContent={showFooter ? footerContent : undefined}
      preventCloseOnOverlayClick={isSubmitting}
      scrollable={scrollable}
      maxHeight={maxHeight}
      className={cn("p-0", className)}
      showCloseButton={!hideCloseButton}
    >
      <form 
        onSubmit={handleSubmit} 
        className={cn(
          "space-y-4",
          scrollable && "pb-1",
          formClassName
        )}
        id="modal-form"
      >
        {children}
      </form>
    </Modal>
  );
};

export default FormModal;