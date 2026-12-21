import { useMemo } from "react";
import { useTasks } from "../../../store/tasksStore";
import type {
  TaskCategoryData,
  TaskCategoryItem,
} from "../../../types/category";
import type { Task } from "../../../types/task";
import Accordion from "../../ui/Accordion";
import TaskButton from "./TaskButton";
import { Pencil } from "lucide-react";

type CategoriesListProps = {
  openEditTaskModal: (taskId: string) => void;
  openEditCategoryModal: (categoryId: string) => void;
};

export default function CategoriesList({
  openEditTaskModal,
  openEditCategoryModal,
}: CategoriesListProps) {
  const categoriesList = useTasks((state) => state.categoriesList);
  const tasksList = useTasks((state) => state.tasksList);
  const categoryFiltersChosen = useTasks(
    (state) => state.categoryFiltersChosen,
  );
  const cycleFiltersChosen = useTasks((state) => state.cycleFiltersChosen);
  const priorityFiltersChosen = useTasks(
    (state) => state.priorityFiltersChosen,
  );
  const assigneeFiltersChosen = useTasks(
    (state) => state.assigneeFiltersChosen,
  );
  const dateFiltersChosen = useTasks((state) => state.dateFiltersChosen);

  const filteredTaskIds = useMemo(
    () =>
      tasksList
        .filter((task: Task) => {
          const matchesCategory =
            categoryFiltersChosen.length === 0 ||
            categoryFiltersChosen.includes(task.category.id);

          const matchesCycle =
            cycleFiltersChosen.length === 0 ||
            (task.details.cycleDetails &&
              cycleFiltersChosen.includes(task.details.cycleDetails));

          const matchesPriority =
            priorityFiltersChosen.length === 0 ||
            (task.details.priority !== null &&
              priorityFiltersChosen.includes(task.details.priority));

          const matchesAssignee =
            assigneeFiltersChosen.length === 0 ||
            (task.details.assigneeId &&
              assigneeFiltersChosen.includes(task.details.assigneeId));

          const matchesDate =
            (!dateFiltersChosen.from && !dateFiltersChosen.to) ||
            (!!task.details.dueDate &&
              (!dateFiltersChosen.from ||
                task.details.dueDate >= dateFiltersChosen.from) &&
              (!dateFiltersChosen.to ||
                task.details.dueDate <= dateFiltersChosen.to));

          return (
            matchesCategory &&
            matchesCycle &&
            matchesPriority &&
            matchesAssignee &&
            matchesDate
          );
        })
        .map((task) => task.id),
    [
      tasksList,
      categoryFiltersChosen,
      cycleFiltersChosen,
      priorityFiltersChosen,
      assigneeFiltersChosen,
      dateFiltersChosen,
    ],
  );

  const filteredCategoriesList = useMemo(
    () =>
      categoriesList
        .map((category) => ({
          ...category,
          tasks: category.tasks.filter((task) =>
            filteredTaskIds.includes(task.id),
          ),
        }))
        .filter((category) => category.tasks.length > 0),
    [categoriesList, filteredTaskIds],
  );

  return (
    <div className="px-3 py-4 lg:px-7">
      {filteredCategoriesList.length ? (
        filteredCategoriesList.map((categoryObject: TaskCategoryData) => (
          <Accordion
            key={categoryObject.id}
            title={categoryObject.name}
            initiallyOpen={categoryObject.initiallyOpen}
            labelColor={categoryObject.color}
            actions={
              <button
                type="button"
                onClick={() => openEditCategoryModal(categoryObject.id)}
                aria-label={`Edit category ${categoryObject.name}`}
                title="Edit category"
                className="flex items-center justify-center p-2 rounded cursor-pointer hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                <Pencil size={18} color="#1e1e24" />
              </button>
            }
          >
            {categoryObject.tasks.map((task: TaskCategoryItem) => (
              <TaskButton
                key={task.id}
                name={task.name}
                onClick={() => openEditTaskModal(task.id)}
              />
            ))}
          </Accordion>
        ))
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 py-8">
          <p className="text-lg text-text-secondary text-semibold">
            No tasks found for the selected filters.
          </p>
          <p className="text-text-secondary">
            Try adjusting your filters or adding new tasks.
          </p>
        </div>
      )}
    </div>
  );
}
