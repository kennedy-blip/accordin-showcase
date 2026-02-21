import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { cn } from "@/utils/cn";

type AccordionContextValue = {
  openItems: string[];
  toggleItem: (id: string) => void;
  type: "single" | "multiple";
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within an Accordion");
  }
  return context;
}

interface AccordionProps {
  type: "single" | "multiple";
  defaultValue?: string[];
  children: ReactNode;
  className?: string;
}

export function Accordion({ type, defaultValue = [], children, className }: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultValue);

  const toggleItem = useCallback(
    (id: string) => {
      setOpenItems((prev) => {
        if (type === "single") {
          return prev.includes(id) ? [] : [id];
        }
        return prev.includes(id)
          ? prev.filter((item) => item !== id)
          : [...prev, id];
      });
    },
    [type]
  );

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, type }}>
      <div className={cn("space-y-2", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({ id, children, className }: AccordionItemProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300",
        className
      )}
      data-id={id}
    >
      {children}
    </div>
  );
}

interface AccordionTriggerProps {
  id: string;
  children: ReactNode;
  className?: string;
  icon?: "chevron" | "plus" | "arrow";
}

export function AccordionTrigger({ id, children, className, icon = "chevron" }: AccordionTriggerProps) {
  const { openItems, toggleItem } = useAccordion();
  const isOpen = openItems.includes(id);

  const renderIcon = () => {
    const iconClasses = cn(
      "h-5 w-5 transition-transform duration-300 ease-out",
      isOpen && (icon === "chevron" || icon === "arrow") && "rotate-180",
      isOpen && icon === "plus" && "rotate-45"
    );

    if (icon === "plus") {
      return (
        <svg
          className={iconClasses}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    }

    if (icon === "arrow") {
      return (
        <svg
          className={iconClasses}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    }

    return (
      <svg
        className={iconClasses}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    );
  };

  return (
    <button
      onClick={() => toggleItem(id)}
      className={cn(
        "flex w-full items-center justify-between px-5 py-4 text-left font-medium text-slate-900 transition-colors duration-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2",
        className
      )}
      aria-expanded={isOpen}
    >
      {children}
      <span className="ml-4 flex-shrink-0 text-slate-500">{renderIcon()}</span>
    </button>
  );
}

interface AccordionContentProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function AccordionContent({ id, children, className }: AccordionContentProps) {
  const { openItems } = useAccordion();
  const isOpen = openItems.includes(id);

  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-300 ease-in-out",
        isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
      )}
    >
      <div
        className={cn(
          "px-5 pb-4 text-slate-600",
          isOpen && "animate-fadeIn",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
