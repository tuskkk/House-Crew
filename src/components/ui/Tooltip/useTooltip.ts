import { useCallback, useState } from "react";
import type { ReactNode } from "react";

export interface TooltipState {
  target: HTMLElement;
  content: ReactNode;
  color: string;
}

export const useTooltip = () => {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const showTooltip = useCallback(
    (target: HTMLElement, content: ReactNode, color: string) => {
      setTooltip({ target, content, color });
    },
    [],
  );

  const hideTooltip = useCallback((target?: HTMLElement) => {
    setTooltip((current) => {
      // Don't hide another event's tooltip.
      if (target && current?.target !== target) {
        return current;
      }

      return null;
    });
  }, []);

  return {
    tooltip,
    showTooltip,
    hideTooltip,
  };
};
