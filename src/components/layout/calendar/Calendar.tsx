import type { CalendarEvent } from "../../../types/calendar.ts";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";
import styles from "./Calendar.module.css";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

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
  const headerToolbar = isMobile
    ? {
        start: "prev next",
        center: "title yearDropdown",
        end: "Month,Week,Day",
      }
    : {
        start: "prev next title yearDropdown",
        end: "Month,Week,Day",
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
  return (
    <div className={styles.calendarWrapper}>
      <FullCalendar
        plugins={[classicThemePlugin, dayGridPlugin]}
        initialView="dayGridMonth"
        firstDay={1}
        headerToolbar={headerToolbar}
        events={events}
        height="auto"
        buttons={{ yearDropdown }}
      />
    </div>
  );
};

export default Calendar;
