import type { Task, TaskDetailFilterType } from "../types/task";
import type {
  CalendarEvent,
  CalendarEventDetailFilterType,
} from "../types/calendar";

const createUniqueOptions = <TItem, TValue extends string>(
  items: TItem[],
  getValue: (item: TItem) => TValue | null | undefined,
) => {
  return items.reduce<{ id: TValue; name: string }[]>((acc, item) => {
    const value = getValue(item);

    if (value && !acc.some((option) => option.id === value)) {
      acc.push({
        id: value,
        name: value,
      });
    }

    return acc;
  }, []);
};

export const taskDetailsOptions = <T extends string>(
  tasksList: Task[],
  propertyName: TaskDetailFilterType,
) => {
  return createUniqueOptions(tasksList, (task) => {
    return task.details[propertyName] as T | null | undefined;
  });
};

export const calendarEventDetailsOptions = <T extends string>(
  eventsList: CalendarEvent[],
  propertyName: CalendarEventDetailFilterType,
) => {
  return createUniqueOptions(eventsList, (event) => {
    return event.extendedProps.task.details[propertyName] as
      T | null | undefined;
  });
};
