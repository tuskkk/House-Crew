import {
  type ReactNode,
  type PointerEvent,
  type FocusEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

type Placement = "top" | "bottom";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: Placement;
  disabled?: boolean;
  offset?: number;
}

interface Position {
  top: number;
  left: number;
  placement: Placement;
}

const VIEWPORT_PADDING = 8;

export const Tooltip = ({
  content,
  children,
  placement = "top",
  disabled = false,
  offset = 8,
}: TooltipProps) => {
  const tooltipId = useId();

  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);

  const showTooltip = useCallback(() => {
    if (!disabled) {
      setIsOpen(true);
    }
  }, [disabled]);

  const hideTooltip = useCallback(() => {
    setIsOpen(false);
    setPosition(null);
  }, []);

  // Only mouse hover opens the tooltip.
  // Touch interactions are left to the wrapped element.
  const handlePointerEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse") {
      showTooltip();
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse") {
      hideTooltip();
    }
  };

  // Keyboard accessibility.
  const handleFocus = () => showTooltip();

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    const nextTarget = event.relatedTarget as Node | null;

    if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
      hideTooltip();
    }
  };

  // Calculate tooltip position within the viewport.
  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;

    if (!trigger || !tooltip) return;

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Horizontal positioning.
    const maxLeft = Math.max(
      VIEWPORT_PADDING,
      viewportWidth - tooltipRect.width - VIEWPORT_PADDING,
    );

    const left = Math.min(
      Math.max(
        triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2,
        VIEWPORT_PADDING,
      ),
      maxLeft,
    );

    // Vertical positioning.
    const spaceAbove = triggerRect.top - offset;
    const spaceBelow = viewportHeight - triggerRect.bottom - offset;

    let actualPlacement = placement;

    if (
      placement === "top" &&
      spaceAbove < tooltipRect.height &&
      spaceBelow > spaceAbove
    ) {
      actualPlacement = "bottom";
    } else if (
      placement === "bottom" &&
      spaceBelow < tooltipRect.height &&
      spaceAbove > spaceBelow
    ) {
      actualPlacement = "top";
    }

    let top =
      actualPlacement === "top"
        ? triggerRect.top - tooltipRect.height - offset
        : triggerRect.bottom + offset;

    // Final viewport boundary protection.
    top = Math.min(
      Math.max(top, VIEWPORT_PADDING),
      Math.max(
        VIEWPORT_PADDING,
        viewportHeight - tooltipRect.height - VIEWPORT_PADDING,
      ),
    );

    setPosition({
      top,
      left,
      placement: actualPlacement,
    });
  }, [placement, offset]);

  useLayoutEffect(() => {
    if (!isOpen || disabled) return;

    updatePosition();

    const handleViewportChange = () => updatePosition();

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    const observer = new ResizeObserver(handleViewportChange);

    if (triggerRef.current) {
      observer.observe(triggerRef.current);
    }

    if (tooltipRef.current) {
      observer.observe(tooltipRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
      observer.disconnect();
    };
  }, [isOpen, disabled, updatePosition]);

  // Close on Escape.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hideTooltip();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, hideTooltip]);

  if (disabled) {
    return <>{children}</>;
  }

  return (
    <span
      ref={triggerRef}
      className="inline-flex"
      aria-describedby={isOpen ? tooltipId : undefined}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}
      {isOpen &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className="fixed z-[9999] w-max max-w-[min(20rem,calc(100vw-16px))] max-h-[calc(100dvh-16px)] overflow-y-auto
              rounded-lg border border-[var(--color-primary)] bg-[var(--color-accent)] px-3 py-2 text-left text-xs leading-relaxed
              text-[var(--color-background)] shadow-lg pointer-events-none transition-opacity duration-150"
            style={{
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              visibility: position ? "visible" : "hidden",
              overflowWrap: "anywhere",
            }}
          >
            {content}
          </div>,
          document.body,
        )}
    </span>
  );
};
