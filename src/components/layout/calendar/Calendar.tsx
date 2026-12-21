import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";
import styles from "./Calendar.module.css";
import { ChevronDown } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import type { ButtonInfo, EventDisplayInfo } from "@fullcalendar/react";
import type { DateClickInfo } from "@fullcalendar/react";
import { Tooltip } from "../../ui/Tooltip/Tooltip.tsx";
import { useCalendarTooltip } from "./hooks/useCalendarTooltip.tsx";
import { useCalendar } from "../../../store/calendarStore.tsx";
import { useTasks } from "../../../store/tasksStore";
import Modal from "../../../components/ui/Modal";
import EditTaskForm from "../tasks/forms/task/EditTaskForm.tsx";
import type { CalendarEvent } from "../../../types/calendar";

const MOBILE_BREAKPOINT = 768;

const Calendar = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches,
  );
  const [editableEvent, setEditableEvent] = useState<CalendarEvent | null>(
    null,
  );
  const events = useCalendar((state) => state.eventsList);
  const categoriesList = useTasks((state) => state.categoriesList);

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

  const getEventClass = (arg: EventDisplayInfo): string => {
    const status = arg.event.extendedProps.task.details.status;

    const statusClass =
      status === "success"
        ? styles.eventSuccess
        : status === "overdue"
          ? styles.eventOverdue
          : "";

    return `${styles.clickableEvent} ${statusClass}`.trim();
  };

  const handleDateClick = (info: DateClickInfo) => {
    const calendarApi = info.view.calendar;

    calendarApi.changeView("dayGridDay", info.date);
  };

  const categories = useMemo(
    () =>
      categoriesList.map(({ id, name, color }) => ({
        id,
        name,
        color,
      })),
    [categoriesList],
  );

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
        eventClass={getEventClass}
        rowEventTitleClass={styles.eventTitle}
        dayCellClass={styles.clickableDay}
        eventClick={(eventClickInfo) => {
          const event = eventClickInfo.event;

          setEditableEvent({
            id: event.id,
            title: event.title,
            start: event.startStr,
            color: event.color,
            contrastColor: event.contrastColor,
            extendedProps: { task: event.extendedProps.task },
          });
        }}
        dateClick={handleDateClick}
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
      {editableEvent && (
        <Modal title="Edit Task" onClose={() => setEditableEvent(null)}>
          <EditTaskForm
            categoriesList={categories}
            closeForm={() => setEditableEvent(null)}
            task={editableEvent}
            type="eventTask"
          />
        </Modal>
      )}
    </div>
  );
};

export default Calendar;
