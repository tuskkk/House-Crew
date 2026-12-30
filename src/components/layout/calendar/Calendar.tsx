import FullCalendar from "@fullcalendar/react";
import type { CalendarApi } from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";
import styles from "./Calendar.module.css";
import { useState, useMemo, useRef } from "react";
import type { EventDisplayInfo } from "@fullcalendar/react";
import type { DateClickInfo } from "@fullcalendar/react";
import { Tooltip } from "../../ui/Tooltip/Tooltip.tsx";
import { useCalendarTooltip } from "./hooks/useCalendarTooltip.tsx";
import { useCalendar } from "../../../store/calendarStore.tsx";
import CalendarToolbar from "./CalendarToolbar.tsx";
import CalendarFilters from "../filters/CalendarFilters.tsx";
import Modal from "../../../components/ui/Modal";
import EditTaskForm from "../tasks/forms/task/EditTaskForm.tsx";
import type { CalendarEvent } from "../../../types/calendar";
import AddCategoryForm from "../tasks/forms/category/AddCategoryForm.tsx";

const Calendar = () => {
  const calendarRef = useRef<{ getApi: () => CalendarApi } | null>(null);

  const [editableEvent, setEditableEvent] = useState<CalendarEvent | null>(
    null,
  );
  const [categoryModalOpened, setIsCategoryModalOpened] = useState(false);
  const [calendarTitle, setCalendarTitle] = useState("");
  const [activeView, setActiveView] = useState("dayGridMonth");

  const events = useCalendar((state) => state.eventsList);
  const categoriesList = useCalendar((state) => state.categoriesList);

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

  const calendarApi = () => calendarRef.current?.getApi();

  const handlePrevious = () => {
    calendarApi()?.prev();
  };

  const handleNext = () => {
    calendarApi()?.next();
  };

  const handleViewChange = (view: string) => {
    calendarApi()?.changeView(view);
  };

  const handleYearDropdownClick = () => {
    console.log("Open year selector");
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

  const handleDatesSet = (info: { view: { title: string; type: string } }) => {
    setCalendarTitle(info.view.title);
    setActiveView(info.view.type);
  };

  const { tooltip, handleEventDidMount, handleEventWillUnmount } =
    useCalendarTooltip();

  return (
    <div className={styles.calendarWrapper}>
      <CalendarToolbar
        title={calendarTitle}
        activeView={activeView}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onViewChange={handleViewChange}
        onYearDropdownClick={handleYearDropdownClick}
      />
      <div className="mb-6 border border-border p-4 rounded shadow-xs">
        <CalendarFilters setIsCategoryModalOpened={setIsCategoryModalOpened} />
      </div>
      <FullCalendar
        ref={calendarRef}
        plugins={[classicThemePlugin, dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={false}
        firstDay={1}
        events={events}
        datesSet={handleDatesSet}
        eventContent={(eventInfo) => (
          <div className="h-full w-full cursor-pointer truncate">
            {eventInfo.event.title}
          </div>
        )}
        eventDidMount={handleEventDidMount}
        eventWillUnmount={handleEventWillUnmount}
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
      {categoryModalOpened && (
        <Modal
          title="Add New Category"
          onClose={() => setIsCategoryModalOpened(false)}
        >
          <AddCategoryForm closeForm={() => setIsCategoryModalOpened(false)} />
        </Modal>
      )}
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
