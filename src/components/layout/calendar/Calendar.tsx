import type { CalendarEvent } from "../../../types/calendar.ts";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";
import styles from "./Calendar.module.css";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { ButtonInfo } from "@fullcalendar/react";
import { Tooltip } from "../../ui/Tooltip/Tooltip.tsx";
import { useCalendarTooltip } from "./hooks/useCalendarTooltip.tsx";

interface CalendarProps {
  events: CalendarEvent[];
}

const MOBILE_BREAKPOINT = 768;

const Calendar = ({ events }: CalendarProps) => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const calendarViewMode = ["dayGridMonth", "dayGridWeek", "dayGridDay"];
  const headerToolbar = isMobile
    ? {
        start: "prev next",
        center: "title yearDropdown",
        end: calendarViewMode.join(","),
      }
    : {
        start: "prev next title yearDropdown",
        end: calendarViewMode.join(","),
      };

  // todo: add function to change year
  const yearDropdown = {
    text: "",
    hint: "Change year",
    iconContent: () => <ChevronDown size={16} />,
    click: () => {
      console.log("Open year selector");
    },
  };
  // enable detecting the selected calendar mode button and applying a different style to it
  const buttonClass = (info: ButtonInfo) => {
    if (info.isSelected) {
      return styles.activeButton;
    }
    if (calendarViewMode.includes(info.name)) {
      return styles.viewButtonGroup;
    }
    return "";
  };
  const { tooltip, handleEventDidMount, handleEventWillUnmount } =
    useCalendarTooltip();

  return (
    <div className={styles.calendarWrapper}>
      <FullCalendar
        plugins={[classicThemePlugin, dayGridPlugin, interactionPlugin]}
        initialView={calendarViewMode[0]}
        firstDay={1}
        headerToolbar={headerToolbar}
        events={events}
        buttons={{ yearDropdown }}
        eventContent={(eventInfo) => {
          return (
            <div className="h-full w-full cursor-pointer truncate">
              {eventInfo.event.title}
            </div>
          );
        }}
        eventDidMount={handleEventDidMount}
        eventWillUnmount={handleEventWillUnmount}
        buttonClass={buttonClass}
        eventClass={styles.clickableEvent}
        rowEventTitleClass={styles.eventTitle}
        views={{
          dayGridMonth: {
            contentHeight: "auto",
          },
          dayGridWeek: {
            contentHeight: 400,
            rowEventClass: styles.middleEvent,
          },
          dayGridDay: {
            contentHeight: "auto",
            rowEventClass: styles.largeEvent,
          },
        }}
      />
      <Tooltip
        target={tooltip?.target ?? null}
        content={tooltip?.content ?? null}
        color={tooltip?.color ?? "var(--color-accent)"}
      />
    </div>
  );
};

export default Calendar;
