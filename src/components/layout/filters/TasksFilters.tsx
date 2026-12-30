import FiltersLayout from "./FiltersLayout";
import AddCategoryButton from "./AddCategoryButton";
import { Filter } from "./Filter";
import TasksActiveFilters from "./TasksActiveFilters";
import { useMemo } from "react";
import { useTasks } from "../../../store/tasksStore";
import { taskDetailsOptions as detailsOptions } from "../../../utils/detailsOptions";
import type {
  ModalType,
  TaskPersonDetails,
  Cycle,
  Priority,
} from "../../../types/task";
import { mockUsers } from "../../../data/mockUsers";

interface TasksFiltersProps {
  setActiveModal: (modalType: ModalType) => void;
}

export default function TasksFilters({ setActiveModal }: TasksFiltersProps) {
  const categoriesList = useTasks((state) => state.categoriesList);
  const tasksList = useTasks((state) => state.tasksList);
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
  const dueDateFiltersChosen = useTasks((state) => state.dateFiltersChosen);
  const categoriesOptions = useMemo(
    () =>
      categoriesList.map(({ id, name }) => ({
        id,
        name,
      })),
    [categoriesList],
  );

  const cycleOptions = useMemo(
    () => detailsOptions<Cycle>(tasksList, "cycleDetails"),
    [tasksList],
  );
  const priorityOptions = useMemo(
    () => detailsOptions<Priority>(tasksList, "priority"),
    [tasksList],
  );
  const assigneeOptions = useMemo(
    () =>
      detailsOptions<string>(tasksList, "assigneeId").map((option) => {
        const user = mockUsers.find(
          (user: TaskPersonDetails) => user.id === option.id,
        );
        return {
          id: option.id,
          name: user ? user.name : option.name,
        };
      }),
    [tasksList],
  );
  return (
    <FiltersLayout
      activeFilters={
        <TasksActiveFilters
          categoriesOptions={categoriesOptions}
          cycleOptions={cycleOptions}
          priorityOptions={priorityOptions}
          assigneeOptions={assigneeOptions}
        />
      }
    >
      <Filter
        filterName="Category"
        options={categoriesOptions}
        selectedOptions={categoryFiltersChosen}
        submitOptions={setCategoryFilters}
        dropdownChildren={
          <AddCategoryButton openModal={() => setActiveModal("addCategory")} />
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
        className="min-w-28"
        filterName="Due date"
        options={[]}
        selectedOptions={dueDateFiltersChosen}
        submitOptions={() => {}}
      />
    </FiltersLayout>
  );
}
