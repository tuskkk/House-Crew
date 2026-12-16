import { useCallback, useRef } from "react";
import { useTooltip } from "../../../ui/Tooltip/useTooltip";
import type { EventTask } from "../../../../types/calendar";
import { statusLabels } from "../../../../constants/status";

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
          <div className="flex flex-col gap-2">
            <p className="font-semibold">{task.name}</p>
            <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5">
              <span className="text-white/80">Assigned to:</span>
              <span>{task.details.assigneeId || "Unassigned"}</span>

              <span className="text-white/80">Priority:</span>
              <span className="capitalize">{task.details.priority || "—"}</span>

              <span className="text-white/80">Due:</span>
              <span>{task.details.dueDate || "No date"}</span>

              <span className="text-white/80">Status:</span>
              <span>{statusLabels[task.details.status]}</span>
            </div>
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
