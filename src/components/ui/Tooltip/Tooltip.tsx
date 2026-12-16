import { useCallback, useLayoutEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface TooltipProps {
  target: HTMLElement | null;
  content: ReactNode;
  color: string;
  offset?: number;
}

interface Position {
  top: number;
  left: number;
  placement: "top" | "bottom";
  arrowLeft: number;
}

const VIEWPORT_PADDING = 8;

export const Tooltip = ({
  target,
  content,
  color,
  offset = 8,
}: TooltipProps) => {
  const [tooltipElement, setTooltipElement] = useState<HTMLDivElement | null>(
    null,
  );

  const [position, setPosition] = useState<Position | null>(null);

  const updatePosition = useCallback(() => {
    if (!target || !tooltipElement || !target.isConnected) return;

    const targetRect = target.getBoundingClientRect();
    const tooltipRect = tooltipElement.getBoundingClientRect();

    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;

    // Horizontal positioning.
    const maxLeft = Math.max(
      VIEWPORT_PADDING,
      viewportWidth - tooltipRect.width - VIEWPORT_PADDING,
    );

    const left = Math.min(
      Math.max(
        targetRect.left + targetRect.width / 2 - tooltipRect.width / 2,
        VIEWPORT_PADDING,
      ),
      maxLeft,
    );

    // Vertical positioning.
    const spaceAbove = targetRect.top - offset;
    const spaceBelow = viewportHeight - targetRect.bottom - offset;

    const showAbove =
      spaceAbove >= tooltipRect.height || spaceAbove >= spaceBelow;

    const actualPlacement = showAbove ? "top" : "bottom";

    let top = showAbove
      ? targetRect.top - tooltipRect.height - offset
      : targetRect.bottom + offset;

    top = Math.min(
      Math.max(top, VIEWPORT_PADDING),
      Math.max(
        VIEWPORT_PADDING,
        viewportHeight - tooltipRect.height - VIEWPORT_PADDING,
      ),
    );

    // Keep arrow pointing towards the event.
    const targetCenter = targetRect.left + targetRect.width / 2;

    const arrowLeft = Math.min(
      Math.max(targetCenter - left - 5, 10),
      tooltipRect.width - 10,
    );

    setPosition({
      top,
      left,
      placement: actualPlacement,
      arrowLeft,
    });
  }, [target, tooltipElement, offset]);

  useLayoutEffect(() => {
    if (!target || !tooltipElement) return;

    let animationFrameId: number;

    const schedulePositionUpdate = () => {
      cancelAnimationFrame(animationFrameId);

      animationFrameId = requestAnimationFrame(() => {
        updatePosition();
      });
    };

    schedulePositionUpdate();

    window.addEventListener("resize", schedulePositionUpdate);
    window.addEventListener("scroll", schedulePositionUpdate, true);

    const observer = new ResizeObserver(schedulePositionUpdate);

    observer.observe(target);
    observer.observe(tooltipElement);

    return () => {
      cancelAnimationFrame(animationFrameId);

      window.removeEventListener("resize", schedulePositionUpdate);
      window.removeEventListener("scroll", schedulePositionUpdate, true);

      observer.disconnect();
    };
  }, [target, tooltipElement, updatePosition]);

  if (!target || !target.isConnected) return null;

  return createPortal(
    <div
      ref={setTooltipElement}
      role="tooltip"
      className={`fixed z-[9999] w-max max-w-[min(20rem,calc(100vw-16px))] rounded-lg border border-transparent px-3 py-2
      text-sm leading-relaxed shadow-2xl shadow-inner pointer-events-none transition-opacity duration-150`}
      style={{
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? "visible" : "hidden",
        backgroundColor: color,
        color: "var(--color-background)",
        overflowWrap: "anywhere",
      }}
    >
      {/* Tooltip content */}
      <div className="max-h-[calc(100dvh-32px)] overflow-y-auto">{content}</div>

      {/* Tooltip arrow */}
      <span
        className={`absolute left-0 size-2.5 rotate-45`}
        style={{
          left: position?.arrowLeft ?? 0,
          backgroundColor: color,
          ...(position?.placement === "top" ? { bottom: -5 } : { top: -5 }),
        }}
      />
    </div>,
    document.body,
  );
};
