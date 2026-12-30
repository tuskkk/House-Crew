import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const CALENDAR_VIEWS = [
  { id: "dayGridMonth", label: "Month" },
  { id: "dayGridWeek", label: "Week" },
  { id: "dayGridDay", label: "Day" },
];

interface CalendarToolbarProps {
  title: string;
  activeView: string;
  onPrevious: () => void;
  onNext: () => void;
  onViewChange: (view: string) => void;
  onYearDropdownClick: () => void;
}

export default function CalendarToolbar({
  title,
  activeView,
  onPrevious,
  onNext,
  onViewChange,
  onYearDropdownClick,
}: CalendarToolbarProps) {
  return (
    <div className="mb-6 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous period"
            className="inline-flex items-center justify-center rounded-md p-1.5 text-primary transition-colors hover:bg-secondary hover:text-primary-hover"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next period"
            className="inline-flex items-center justify-center rounded-md p-1.5 text-primary transition-colors hover:bg-secondary hover:text-primary-hover"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex items-center text-xl font-bold text-text-primary md:text-2xl">
          {title}
          <button
            type="button"
            onClick={onYearDropdownClick}
            aria-label="Change year"
            className="ml-2 inline-flex items-center justify-center rounded-md p-1.5 text-primary transition-colors hover:bg-secondary hover:text-primary-hover"
          >
            <ChevronDown size={20} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {CALENDAR_VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => onViewChange(id)}
            aria-pressed={activeView === id}
            className={`rounded-md border px-3 py-2 text-primary transition-colors hover:border-secondary hover:bg-secondary hover:text-primary-hover ${
              activeView === id
                ? "border-secondary bg-secondary"
                : "border-transparent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
