import { Filter } from "./Filter";
import CalendarActiveFilters from "./CalendarActiveFilters";
import FiltersLayout from "./FiltersLayout";
import AddCategoryButton from "./AddCategoryButton";
import { useMemo } from "react";
import { useCalendar } from "../../../store/calendarStore";
import { calendarEventDetailsOptions as detailsOptions } from "../../../utils/detailsOptions";
import type {
  TaskPersonDetails,
  Cycle,
  Priority,
  Status,
} from "../../../types/task";
import { mockUsers } from "../../../data/mockUsers";

interface CalendarFiltersProps {
  setIsCategoryModalOpened: (opened: boolean) => void;
}

export default function CalendarFilters({
  setIsCategoryModalOpened,
}: CalendarFiltersProps) {
  const eventsList = useCalendar((state) => state.eventsList);
  const categoriesList = useCalendar((state) => state.categoriesList);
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
  const categoriesOptions = useMemo(
    () =>
      categoriesList.map(({ id, name }) => ({
        id,
        name,
      })),
    [categoriesList],
  );

  const cycleOptions = useMemo(
    () => detailsOptions<Cycle>(eventsList, "cycleDetails"),
    [eventsList],
  );
  const priorityOptions = useMemo(
    () => detailsOptions<Priority>(eventsList, "priority"),
    [eventsList],
  );
  const assigneeOptions = useMemo(
    () =>
      detailsOptions<string>(eventsList, "assigneeId").map((option) => {
        const user = mockUsers.find(
          (user: TaskPersonDetails) => user.id === option.id,
        );
        return {
          id: option.id,
          name: user ? user.name : option.name,
        };
      }),
    [eventsList],
  );
  const statusOptions = useMemo(
    () => detailsOptions<Status>(eventsList, "status"),
    [eventsList],
  );
  return (
    <FiltersLayout
      activeFilters={
        <CalendarActiveFilters
          categoriesOptions={categoriesOptions}
          cycleOptions={cycleOptions}
          priorityOptions={priorityOptions}
          assigneeOptions={assigneeOptions}
          statusOptions={statusOptions}
        />
      }
    >
      <Filter
        filterName="Category"
        options={categoriesOptions}
        selectedOptions={categoryFiltersChosen}
        submitOptions={setCategoryFilters}
        dropdownChildren={
          <AddCategoryButton openModal={() => setIsCategoryModalOpened(true)} />
        }
      />
      <Filter
        filterName="Cycle"
        options={cycleOptions}
        selectedOptions={cycleFiltersChosen}
        submitOptions={setCycleFilters}
      />
      <Filter
        filterName="Priority"
        options={priorityOptions}
        selectedOptions={priorityFiltersChosen}
        submitOptions={setPriorityFilters}
      />
      {assigneeOptions.length > 0 && (
        <Filter
          filterName="Assignee"
          options={assigneeOptions}
          selectedOptions={assigneeFiltersChosen}
          submitOptions={setAssigneeFilters}
        />
      )}
      <Filter
        filterName="Status"
        options={statusOptions}
        selectedOptions={statusFiltersChosen}
        submitOptions={setStatusFilters}
      />
    </FiltersLayout>
  );
}
