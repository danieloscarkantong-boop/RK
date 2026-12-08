import { Toaster as Sonner } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }) => {
  return (
    <Sonner
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={{
        "--normal-bg": "var(--color-brand-800)",
        "--normal-text": "var(--color-brand-700)",
        "--normal-border": "var(--color-brand-accent)",
        "--border-radius": "0px",
      }}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-none !border !border-brand-accent !bg-brand-800 !font-mono !text-xs !font-bold !uppercase !text-brand-700 !shadow-none",
          title: "!text-xs !font-bold !tracking-wider",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
