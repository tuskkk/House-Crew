import { useTasks } from "../../../store/tasksStore";
import type { Cycle, Priority } from "../../../types/task";
import type { FilterOption, ActiveFilterGroup } from "../../../types/filters";
import ActiveFilters from "./ActiveFilters";

interface TasksActiveFiltersProps {
  categoriesOptions: FilterOption[];
  cycleOptions: FilterOption<Cycle>[];
  priorityOptions: FilterOption<Priority>[];
  assigneeOptions: FilterOption[];
}

export default function TasksActiveFilters({
  categoriesOptions,
  cycleOptions,
  priorityOptions,
  assigneeOptions,
}: TasksActiveFiltersProps) {
  const categoryFiltersChosen = useTasks(
    (state) => state.categoryFiltersChosen,
  );
  const setCategoryFilters = useTasks((state) => state.setCategoryFilters);

  const cycleFiltersChosen = useTasks((state) => state.cycleFiltersChosen);
  const setCycleFilters = useTasks((state) => state.setCycleFilters);

  const priorityFiltersChosen = useTasks(
    (state) => state.priorityFiltersChosen,
  );
  const setPriorityFilters = useTasks((state) => state.setPriorityFilters);

  const assigneeFiltersChosen = useTasks(
    (state) => state.assigneeFiltersChosen,
  );
  const setAssigneeFilters = useTasks((state) => state.setAssigneeFilters);

  const dateFiltersChosen = useTasks((state) => state.dateFiltersChosen);
  const setDateFilters = useTasks((state) => state.setDateFilters);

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
      label: "Due date from",
      options: [],
      selectedOptions: dateFiltersChosen.from ? [dateFiltersChosen.from] : [],
      onRemove: () => setDateFilters({ from: null, to: dateFiltersChosen.to }),
    },
    {
      label: "Due date until",
      options: [],
      selectedOptions: dateFiltersChosen.to ? [dateFiltersChosen.to] : [],
      onRemove: () =>
        setDateFilters({ from: dateFiltersChosen.from, to: null }),
    },
  ];

  return <ActiveFilters filters={filters} />;
}
