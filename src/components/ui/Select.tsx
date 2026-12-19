import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
  color?: string;
  disabled?: boolean;
};

type SelectProps = {
  label: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  onBlur?: React.FocusEventHandler<HTMLDivElement>;
};

const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      label,
      options,
      value = "",
      onChange,
      name,
      error,
      disabled = false,
      id,
      onBlur,
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const typeaheadRef = useRef({
      query: "",
      lastKeyTime: 0,
    });

    const generatedId = useId();
    const selectId = id || name || generatedId;
    const listboxId = `${selectId}-listbox`;

    const selectedOption = options.find((option) => option.value === value);

    const enabledIndexes = options.reduce<number[]>(
      (indexes, option, index) => {
        if (!option.disabled) indexes.push(index);
        return indexes;
      },
      [],
    );

    const setTriggerRef = (node: HTMLButtonElement | null) => {
      triggerRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    // Focus management for the active option.
    useEffect(() => {
      if (isOpen && activeIndex >= 0) {
        optionRefs.current[activeIndex]?.focus();
      }
    }, [isOpen, activeIndex]);

    // Close the dropdown when clicking outside.
    useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen]);

    const getInitialIndex = () => {
      const selectedIndex = options.findIndex(
        (option) => option.value === value && !option.disabled,
      );

      return selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1);
    };

    const openList = (index?: number) => {
      if (disabled || enabledIndexes.length === 0) return;

      const initialIndex = index ?? getInitialIndex();

      setActiveIndex(initialIndex);
      setIsOpen(true);
    };

    const closeList = (restoreFocus = true) => {
      setIsOpen(false);
      typeaheadRef.current.query = "";

      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    };

    const handleSelect = (option: SelectOption) => {
      if (option.disabled) return;

      onChange?.(option.value);
      closeList();
    };

    const moveActiveIndex = (direction: 1 | -1) => {
      if (enabledIndexes.length === 0) return;

      const currentPosition = enabledIndexes.indexOf(activeIndex);

      const nextPosition =
        currentPosition === -1
          ? direction === 1
            ? 0
            : enabledIndexes.length - 1
          : (currentPosition + direction + enabledIndexes.length) %
            enabledIndexes.length;

      setActiveIndex(enabledIndexes[nextPosition]);
    };

    const handleTypeahead = (key: string) => {
      const now = Date.now();

      const query =
        now - typeaheadRef.current.lastKeyTime > 500
          ? key.toLowerCase()
          : typeaheadRef.current.query + key.toLowerCase();

      typeaheadRef.current = {
        query,
        lastKeyTime: now,
      };

      // Repeated letters should cycle through matching options.
      const searchQuery =
        query.length > 1 &&
        [...query].every((character) => character === query[0])
          ? query[0]
          : query;

      const startPosition = enabledIndexes.indexOf(
        isOpen ? activeIndex : getInitialIndex(),
      );

      const orderedIndexes = [
        ...enabledIndexes.slice(startPosition + 1),
        ...enabledIndexes.slice(0, startPosition + 1),
      ];

      const matchingIndex = orderedIndexes.find((index) =>
        options[index].label.toLowerCase().startsWith(searchQuery),
      );

      if (matchingIndex !== undefined) {
        if (!isOpen) {
          setIsOpen(true);
        }

        setActiveIndex(matchingIndex);
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const { key } = event;

      if (key === "Tab") {
        if (isOpen) closeList(false);
        return;
      }

      if (key === "Escape" && isOpen) {
        event.preventDefault();
        closeList();
        return;
      }

      if (key === "ArrowDown") {
        event.preventDefault();

        if (!isOpen) {
          openList();
        } else {
          moveActiveIndex(1);
        }

        return;
      }

      if (key === "ArrowUp") {
        event.preventDefault();

        if (!isOpen) {
          openList(enabledIndexes[enabledIndexes.length - 1]);
        } else {
          moveActiveIndex(-1);
        }

        return;
      }

      if (key === "Home" && isOpen) {
        event.preventDefault();
        setActiveIndex(enabledIndexes[0] ?? -1);
        return;
      }

      if (key === "End" && isOpen) {
        event.preventDefault();
        setActiveIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1);
        return;
      }

      if ((key === "Enter" || key === " ") && !isOpen) {
        event.preventDefault();
        openList();
        return;
      }

      if ((key === "Enter" || key === " ") && isOpen) {
        event.preventDefault();

        const option = options[activeIndex];

        if (option) handleSelect(option);
        return;
      }

      if (
        key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        event.preventDefault();

        if (!isOpen) {
          setActiveIndex(getInitialIndex());
        }

        handleTypeahead(key);
      }
    };

    return (
      <div
        ref={containerRef}
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            onBlur?.(event);
          }
        }}
        className="relative flex w-full flex-col gap-2 pb-4"
      >
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
        </label>
        <button
          ref={setTriggerRef}
          id={selectId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-label={label}
          aria-invalid={!!error}
          className={`relative flex h-12 w-full items-center justify-between border bg-white px-2 text-sm text-text-primary outline-none focus:border-primary focus:ring-1 focus:ring-primary md:px-4 ${
            error ? "border-overdue" : "border-disabled"
          } disabled:cursor-not-allowed disabled:bg-disabled`}
          onClick={() => {
            if (isOpen) {
              closeList(false);
            } else {
              openList();
            }
          }}
        >
          <span className="w-full flex items-center gap-2 pr-1.5">
            {selectedOption ? (
              <>
                {selectedOption.color && (
                  <span
                    className="h-5 w-full shrink-0 rounded-sm border border-disabled"
                    style={{ backgroundColor: selectedOption.color }}
                  />
                )}
                {selectedOption.label && <span>{selectedOption.label}</span>}
              </>
            ) : (
              "Select an option"
            )}
          </span>
          <ChevronDown
            size={20}
            strokeWidth={2}
            className={`shrink-0 text-text-primary transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
        {isOpen && (
          <ul
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="absolute left-0 top-full z-30 mt-1 max-h-60 w-full overflow-y-auto border border-disabled bg-white shadow-md"
          >
            {options.map((option, index) => (
              <li key={option.value} role="presentation">
                <button
                  ref={(node) => {
                    optionRefs.current[index] = node;
                  }}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  disabled={option.disabled}
                  aria-selected={value === option.value}
                  onClick={() => handleSelect(option)}
                  className={`flex w-full items-center gap-2 px-2 py-2 text-left text-sm hover:bg-disabled focus:bg-disabled focus:outline-none md:px-4 ${
                    value === option.value ? "bg-disabled" : ""
                  } disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  {option.color && (
                    <span
                      className="h-5 w-full shrink-0 rounded border border-disabled"
                      style={{
                        backgroundColor: option.color,
                      }}
                    />
                  )}
                  {option.label && <span>{option.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
        {error && <span className="w-full text-xs text-overdue">{error}</span>}
        {name && (
          <input type="hidden" name={name} value={value} disabled={disabled} />
        )}
      </div>
    );
  },
);

Select.displayName = "Select";

export default Select;
