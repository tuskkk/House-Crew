import { useState, useRef, useEffect } from "react";
import AlertModel from "../../../../ui/alerts/AlertModel";
import TaskForm from "./TaskForm";
import { useTasks } from "../../../../../store/tasksStore";
import { useCalendar } from "../../../../../store/calendarStore";
import type { Category } from "../../../../../types/category";
import type { Task, TaskSuccessData } from "../../../../../types/task";
import type { TaskFormData } from "./taskSchema";
import type { CalendarEvent } from "../../../../../types/calendar";

type EditTaskFormProps = {
  closeForm: () => void;
  categoriesList: Category[];
  task: Task | CalendarEvent;
  type?: "task" | "eventTask";
};

const EditTaskForm = ({
  closeForm,
  categoriesList,
  task,
  type = "task",
}: EditTaskFormProps) => {
  const [successData, setSuccessData] = useState<TaskSuccessData>({
    isSuccessShown: false,
    taskName: null,
  });

  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const updateTask = useTasks((state) => state.updateTask);
  const updateEvent = useCalendar((state) => state.updateEvent);

  const editableTask =
    type === "eventTask"
      ? (task as CalendarEvent).extendedProps.task
      : (task as Task);

  const onSubmit = (data: TaskFormData) => {
    // temporary solution before API is implemented, to update the task in 2 stores: tasksStore and calendarStore
    updateTask({
      ...(task as Task),
      category: {
        id: data.category,
        name:
          categoriesList.find(
            (category: Category) => category.id === data.category,
          )?.name ?? "",
        color:
          categoriesList.find(
            (category: Category) => category.id === data.category,
          )?.color ?? "",
      },
      name: data.name,
      details: {
        ...editableTask.details,
        ...(data.cycleDetails
          ? { cycleDetails: data.cycleDetails }
          : { cycleDetails: undefined }),
        dueDate: data.dueDate || null,
        priority: data.priority || null,
        assigneeId: data.assigneeId || undefined,
        status: data.status,
      },
    });
    // temporary solution before API is implemented, to update the task in 2 stores: tasksStore and calendarStore
    if (type === "eventTask") {
      updateEvent({
        ...(task as CalendarEvent),
        title: data.name,
        start: data.dueDate,
        extendedProps: {
          task: {
            ...editableTask,
            id: editableTask.id,
            category: {
              id: data.category,
              name:
                categoriesList.find(
                  (category: Category) => category.id === data.category,
                )?.name ?? "",
              color:
                categoriesList.find(
                  (category: Category) => category.id === data.category,
                )?.color ?? "",
            },
            name: data.name,
            color: (task as CalendarEvent).extendedProps.task.color,
            details: {
              ...editableTask.details,
              ...(data.cycleDetails
                ? { cycleDetails: data.cycleDetails }
                : { cycleDetails: undefined }),
              dueDate: data.dueDate || null,
              priority: data.priority || null,
              assigneeId: data.assigneeId || undefined,
              status: data.status,
            },
          },
        },
      });
    }

    setSuccessData({
      isSuccessShown: true,
      taskName: data.name,
    });

    closeTimeoutRef.current = setTimeout(() => {
      closeForm();
    }, 5000);
  };

  return (
    <>
      {successData.isSuccessShown ? (
        <AlertModel
          alertType="success"
          title={`The task ${successData.taskName} has been updated successfully`}
          description="Your task details have been saved."
        />
      ) : (
        <TaskForm
          categoriesList={categoriesList}
          task={editableTask}
          onSubmit={onSubmit}
        />
      )}
    </>
  );
};

export default EditTaskForm;
