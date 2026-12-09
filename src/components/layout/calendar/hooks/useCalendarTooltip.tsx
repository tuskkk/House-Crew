import { useCallback, useRef } from "react";
import { useTooltip } from "../../../ui/Tooltip/useTooltip";
import type { EventTask } from "../../../../types/calendar";

interface EventListeners {
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
}

interface CalendarEventMountInfo {
  el: HTMLElement;
  event: {
    extendedProps: {
      task?: EventTask;
    };
  };
}

export const useCalendarTooltip = () => {
  const { tooltip, showTooltip, hideTooltip } = useTooltip();

  const listenersRef = useRef(new Map<HTMLElement, EventListeners>());

  const handleEventDidMount = useCallback(
    (info: CalendarEventMountInfo) => {
      const element = info.el;

      // Only show tooltips on devices with mouse hover.
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
      }

      const task = info.event.extendedProps.task as EventTask | undefined;

      if (!task) return;
      const color = info.event.extendedProps.task?.color as string | undefined;
      if (!color) return;
      const handleMouseEnter = () => {
        showTooltip(
          element,
          <div className="flex flex-col gap-1">
            <p className="font-semibold">{task.name}</p>
            <p>Assigned to: {task.details.assigneeId}</p>
            <p>Priority: {task.details.priority}</p>
            <p>Due: {task.details.dueDate}</p>
          </div>,
          color,
        );
      };

      const handleMouseLeave = () => {
        hideTooltip(element);
      };

      element.addEventListener("mouseenter", handleMouseEnter);
      element.addEventListener("mouseleave", handleMouseLeave);

      listenersRef.current.set(element, {
        handleMouseEnter,
        handleMouseLeave,
      });
    },
    [showTooltip, hideTooltip],
  );

  const handleEventWillUnmount = useCallback(
    (info: CalendarEventMountInfo) => {
      const element = info.el;
      const listeners = listenersRef.current.get(element);

      if (listeners) {
        element.removeEventListener("mouseenter", listeners.handleMouseEnter);

        element.removeEventListener("mouseleave", listeners.handleMouseLeave);

        listenersRef.current.delete(element);
      }

      hideTooltip(element);
    },
    [hideTooltip],
  );

  return {
    tooltip,
    handleEventDidMount,
    handleEventWillUnmount,
  };
};
