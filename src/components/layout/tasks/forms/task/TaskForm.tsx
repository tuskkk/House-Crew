import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../../ui/Button";
import Input from "../../../../ui/Input";
import Select from "../../../../ui/Select";
import type { Category } from "../../../../../types/category";
import type {
  Task,
  Cycle,
  Priority,
  Status,
  TaskPersonDetails,
} from "../../../../../types/task";
import type { TaskFormData, TaskFormInput } from "./taskSchema";
import { taskSchema } from "./taskSchema";
import {
  cycleOptions,
  priorityOptions,
  statusOptions,
} from "../../../../../types/task";
import { mockUsers } from "../../../../../data/mockUsers";
import { statusLabels } from "../../../../../constants/status";

type TaskFormProps = {
  categoriesList: Category[];
  onSubmit: (data: TaskFormData) => void;
  task?: Task;
};

const TaskForm = ({ categoriesList, task, onSubmit }: TaskFormProps) => {
  const mapSelectOptions = (label: string, value: string) => ({ label, value });
  const categorySelectOptions = categoriesList.map((category: Category) =>
    mapSelectOptions(category.name, category.id),
  );
  const cycleSelectOptions = [
    { label: "None", value: "" },
    ...cycleOptions.map((cycleOption: Cycle) =>
      mapSelectOptions(cycleOption, cycleOption),
    ),
  ];
  const prioritySelectOptions = [
    ...priorityOptions.map((priorityOption: Priority) =>
      mapSelectOptions(priorityOption, priorityOption),
    ),
  ];
  const statusSelectOptions = [
    ...statusOptions.map((statusOption: Status) =>
      mapSelectOptions(statusLabels[statusOption], statusOption),
    ),
  ];
  const usersSelectOptions = [
    { label: "None", value: "" },
    ...mockUsers.map((user: TaskPersonDetails) =>
      mapSelectOptions(user.name, user.id),
    ),
  ];

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormInput, unknown, TaskFormData>({
    resolver: zodResolver(taskSchema(categoriesList)),
    defaultValues: {
      category: task?.category.id ?? categoriesList[0]?.id ?? "",
      name: task?.name ?? "",
      cycleDetails: task?.details.cycleDetails ?? "",
      dueDate: task?.details.dueDate ?? "",
      priority: task?.details.priority ?? "low",
      assigneeId: task?.details.assigneeId ?? "",
      status: task?.details.status ?? "pending",
    },
  });

  return (
    <form
      className="w-full flex flex-col gap-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="h-21">
        <Input label="Task name *" {...register("name")} />
        <p className="h-4 text-xs text-overdue pt-1.5">
          {errors.name && errors.name.message}
        </p>
      </div>
      <div className="h-21 flex items-center justify-between gap-4">
        <div className="flex-1">
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select
                label="Category *"
                options={categorySelectOptions}
                {...field}
                error={errors.category?.message}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Controller
            name="cycleDetails"
            control={control}
            render={({ field }) => (
              <Select
                label="Cycle"
                options={cycleSelectOptions}
                {...field}
                value={field.value ?? ""}
                error={errors.cycleDetails?.message}
              />
            )}
          />
        </div>
      </div>
      <div className="h-21 flex items-center justify-between gap-4">
        <div className="flex-1">
          <Input type="date" label="Due date" {...register("dueDate")} />
          <p className="h-4 text-xs text-overdue pt-1.5">
            {errors.dueDate && errors.dueDate.message}
          </p>
        </div>
        <div className="flex-1">
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <Select
                label="Priority"
                options={prioritySelectOptions}
                {...field}
                value={field.value ?? ""}
                error={errors.priority?.message}
              />
            )}
          />
        </div>
      </div>
      <div className="h-21 flex items-center justify-between gap-4">
        <div className="flex-1">
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select
                label="Status"
                options={statusSelectOptions}
                {...field}
                error={errors.status?.message}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Controller
            name="assigneeId"
            control={control}
            render={({ field }) => (
              <Select
                label="Assignee"
                options={usersSelectOptions}
                {...field}
                error={errors.assigneeId?.message}
              />
            )}
          />
        </div>
      </div>
      <div className="flex items-start justify-between pt-2">
        <span className="text-text-primary text-sm">* - required</span>
        <Button type="submit" className="w-28">
          Save
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
