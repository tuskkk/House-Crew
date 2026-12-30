import { useCalendar } from "../../../store/calendarStore";
import type { Cycle, Priority, Status } from "../../../types/task";
import type { FilterOption, ActiveFilterGroup } from "../../../types/filters";
import ActiveFilters from "./ActiveFilters";

interface CalendarActiveFiltersProps {
  categoriesOptions: FilterOption[];
  cycleOptions: FilterOption<Cycle>[];
  priorityOptions: FilterOption<Priority>[];
  assigneeOptions: FilterOption[];
  statusOptions: FilterOption<Status>[];
}

export default function CalendarActiveFilters({
  categoriesOptions,
  cycleOptions,
  priorityOptions,
  assigneeOptions,
  statusOptions,
}: CalendarActiveFiltersProps) {
  const categoryFiltersChosen = useCalendar(
    (state) => state.categoryFiltersChosen,
  );
  const setCategoryFilters = useCalendar((state) => state.setCategoryFilters);

  const cycleFiltersChosen = useCalendar((state) => state.cycleFiltersChosen);
  const setCycleFilters = useCalendar((state) => state.setCycleFilters);

  const priorityFiltersChosen = useCalendar(
    (state) => state.priorityFiltersChosen,
  );
  const setPriorityFilters = useCalendar((state) => state.setPriorityFilters);

  const assigneeFiltersChosen = useCalendar(
    (state) => state.assigneeFiltersChosen,
  );
  const setAssigneeFilters = useCalendar((state) => state.setAssigneeFilters);

  const statusFiltersChosen = useCalendar((state) => state.statusFiltersChosen);
  const setStatusFilters = useCalendar((state) => state.setStatusFilters);

  const filters: ActiveFilterGroup[] = [
    {
      label: "Category",
      options: categoriesOptions,
      selectedOptions: categoryFiltersChosen,
      onRemove: (filter) =>
        setCategoryFilters(
          categoryFiltersChosen.filter((item) => item !== filter),
        ),
    },
    {
      label: "Cycle",
      options: cycleOptions,
      selectedOptions: cycleFiltersChosen,
      onRemove: (filter) =>
        setCycleFilters(cycleFiltersChosen.filter((item) => item !== filter)),
    },
    {
      label: "Priority",
      options: priorityOptions,
      selectedOptions: priorityFiltersChosen,
      onRemove: (filter) =>
        setPriorityFilters(
          priorityFiltersChosen.filter((item) => item !== filter),
        ),
    },
    {
      label: "Assignee",
      options: assigneeOptions,
      selectedOptions: assigneeFiltersChosen,
      onRemove: (filter) =>
        setAssigneeFilters(
          assigneeFiltersChosen.filter((item) => item !== filter),
        ),
    },
    {
      label: "Status",
      options: statusOptions,
      selectedOptions: statusFiltersChosen,
      onRemove: (filter) =>
        setStatusFilters(statusFiltersChosen.filter((item) => item !== filter)),
    },
  ];

  return <ActiveFilters filters={filters} />;
}
