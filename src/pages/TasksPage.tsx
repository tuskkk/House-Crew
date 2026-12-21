import { PageTitle } from "../components/ui/PageTitle";
import SearchBar from "../components/ui/SearchBar";
import Button from "../components/ui/Button";
import CategoriesList from "../components/layout/tasks/CategoriesList";
import Modal from "../components/ui/Modal";
import AddCategoryForm from "../components/layout/tasks/forms/category/AddCategoryForm";
import EditCategoryForm from "../components/layout/tasks/forms/category/EditCategoryForm";
import AddTaskForm from "../components/layout/tasks/forms/task/AddTaskForm";
import EditTaskForm from "../components/layout/tasks/forms/task/EditTaskForm";
import TasksFilters from "../components/layout/filters/TasksFilters";
import { useState, useMemo } from "react";
import { useTasks } from "../store/tasksStore";
import { Plus } from "lucide-react";
import type { ModalType, Task } from "../types/task";
import type { TaskCategoryData } from "../types/category";
import { fetchTaskDetails } from "../services/taskDetails";

export default function TasksPage() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const categoriesList = useTasks((state) => state.categoriesList);
  const searchQuery = useTasks((state) => state.searchQuery);
  const activeCategory = useTasks((state) => state.activeCategory);
  const activeTask = useTasks((state) => state.activeTask);
  const setSearchQuery = useTasks((state) => state.setSearchQuery);
  const setActiveTask = useTasks((state) => state.setActiveTask);
  const setActiveCategory = useTasks((state) => state.setActiveCategory);

  const categories = useMemo(
    () =>
      categoriesList.map(({ id, name, color }) => ({
        id,
        name,
        color,
      })),
    [categoriesList],
  );

  const openEditTaskModal = (taskId: string) => {
    setActiveTask(fetchTaskDetails(taskId));
    setActiveModal("editTask");
  };
  const openEditCategoryModal = (categoryId: string) => {
    setActiveCategory(
      categoriesList.find((cat) => cat.id === categoryId) || null,
    );
    setActiveModal("editCategory");
  };
  const closeEditTaskModal = () => {
    setActiveModal(null);
    setActiveTask(null);
  };
  const closeEditCategoryModal = () => {
    setActiveModal(null);
    setActiveCategory(null);
  };
  return (
    <div className="w-full">
      <PageTitle name="Tasks" />
      <section className="bg-white rounded-sm shadow border-disabled">
        <div className="w-full flex flex-col items-start justify-between gap-4 border-b border-b-disabled px-3 py-4 sm:flex-row lg:px-7">
          <SearchBar
            className="w-full sm:w-auto"
            placeholder="Search Tasks..."
            query={searchQuery}
            setQuery={setSearchQuery}
          />
          <Button
            onClick={() => setActiveModal("addTask")}
            children={
              <div className="flex items-center justify-center gap-1">
                <Plus
                  size={20}
                  color="white"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="text-sm tracking-wide">Add Task</span>
              </div>
            }
          />
        </div>
        <div
          className={`flex items-center justify-between gap-2 border-b border-b-disabled
           scrollbar-thin scrollbar-thumb-accent scrollbar-track-transparent px-3 py-4 overflow-x-auto md:gap-4 lg:px-7`}
        >
          <TasksFilters setActiveModal={setActiveModal} />
        </div>
        <CategoriesList
          openEditTaskModal={openEditTaskModal}
          openEditCategoryModal={openEditCategoryModal}
        />
      </section>
      {activeModal === "addCategory" && (
        <Modal title="Add New Category" onClose={() => setActiveModal(null)}>
          <AddCategoryForm closeForm={() => setActiveModal(null)} />
        </Modal>
      )}
      {activeModal === "editCategory" && (
        <Modal title="Edit Category" onClose={() => setActiveModal(null)}>
          <EditCategoryForm
            closeForm={() => closeEditCategoryModal()}
            category={activeCategory as TaskCategoryData}
          />
        </Modal>
      )}
      {activeModal === "addTask" && (
        <Modal title="Add New Task" onClose={() => setActiveModal(null)}>
          <AddTaskForm
            categoriesList={categories}
            closeForm={() => setActiveModal(null)}
          />
        </Modal>
      )}
      {activeModal === "editTask" && (
        <Modal title="Edit Task" onClose={closeEditTaskModal}>
          <EditTaskForm
            categoriesList={categories}
            closeForm={() => closeEditTaskModal()}
            task={activeTask as Task}
          />
        </Modal>
      )}
    </div>
  );
}
