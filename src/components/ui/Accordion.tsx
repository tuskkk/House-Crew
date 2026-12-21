import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type AccordionProps = {
  title: string;
  initiallyOpen?: boolean;
  labelColor?: string;
  actions?: ReactNode;
  children: ReactNode;
};

const Accordion = ({
  title,
  initiallyOpen,
  labelColor,
  actions,
  children,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(!!initiallyOpen);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="w-full mb-4">
      <div className="relative w-full flex items-center justify-between bg-background hover:bg-secondary/30 hover:shadow-lg rounded shadow-md pr-3 pl-6 py-2 transition-all duration-200">
        {labelColor && (
          <span
            className="absolute left-0 top-0 bottom-0 w-2 rounded-l"
            style={{ backgroundColor: labelColor }}
          />
        )}
        <h2 className="text-md text-accent font-semibold tracking-wide md:text-lg">
          {title}
        </h2>
        <div className="flex items-center gap-3">
          {actions}
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Collapse section" : "Expand section"}
            className="flex items-center justify-center bg-secondary rounded shadow-md px-2 py-2 hover:bg-pending-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary md:px-3 md:py-3"
          >
            {isOpen ? (
              <ChevronUp
                size={28}
                color="#111d4a"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                size={28}
                color="#111d4a"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
      {isOpen && <div className="px-10 py-6">{children}</div>}
    </div>
  );
};

export default Accordion;
