import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../../../ui/Button";
import Input from "../../../../ui/Input";
import AlertModel from "../../../../ui/alerts/AlertModel";
import Select from "../../../../ui/Select";
import { useTasks } from "../../../../../store/tasksStore";
import type { CategorySuccessData } from "../../../../../types/category";
import type { TaskCategoryData } from "../../../../../types/category";
import { categoryColors } from "../../../../../constants/categoryColors";
import { categories } from "../../../../../data/mockTasks";

type AddCategoryFormProps = {
  closeForm: () => void;
};

const AddCategoryForm = ({ closeForm }: AddCategoryFormProps) => {
  const [successData, setSuccessData] = useState<CategorySuccessData>({
    isSuccessShown: false,
    categoryName: null,
  });

  const addCategory = useTasks((state) => state.addCategory);
  const usedColors = categories.map((category) => category.color);
  const freeColors = categoryColors.filter(
    (color) => !usedColors.includes(color),
  );

  const getNextCategoryColor = (categories: TaskCategoryData[]): string => {
    return (
      freeColors[0] ?? categoryColors[categories.length % categoryColors.length]
    );
  };

  const mapSelectOptions = (color: string) => ({
    label: "",
    value: color,
    color,
  });
  const colorSelectOptions = freeColors.map(mapSelectOptions);

  const categorySchema = z.object({
    name: z
      .string()
      .min(3, "Category name must contain at least 3 characters")
      .max(32, "Category name is too long"),
    color: z
      .union([z.enum(freeColors), z.literal(""), z.null()])
      .transform((value) => (value === "" ? null : value))
      .optional(),
  });

  type AddCategoryFormInput = z.input<typeof categorySchema>;
  type AddCategoryFormData = z.output<typeof categorySchema>;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AddCategoryFormInput, unknown, AddCategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      color: "",
    },
  });

  const onSubmit = (data: AddCategoryFormData) => {
    addCategory({
      id: crypto.randomUUID(),
      name: data.name,
      color: data.color ?? getNextCategoryColor(categories),
      tasks: [],
    });
    setSuccessData({
      ...successData,
      isSuccessShown: true,
      categoryName: data.name,
    });
    setTimeout(() => {
      closeForm();
    }, 5000);
  };

  return (
    <>
      {successData.isSuccessShown ? (
        <AlertModel
          alertType="success"
          title={`The new category ${successData.categoryName} has been added successfully`}
        />
      ) : (
        <form
          className="w-full flex flex-col items-center justify-between md:gap-4 md:flex-row"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="h-26 w-full md:flex-1">
            <Input label="New category name" {...register("name")} />
            <p className="h-4 text-xs text-overdue pt-1.5">
              {errors.name && errors.name.message}
            </p>
          </div>
          <div className="h-26 w-full md:flex-1">
            <Controller
              name="color"
              control={control}
              render={({ field }) => (
                <Select
                  label="Category color"
                  options={colorSelectOptions}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                  error={errors.color?.message}
                />
              )}
            />
            <p className="h-4 text-xs text-overdue pt-1.5">
              {errors.color && errors.color.message}
            </p>
          </div>
          <Button type="submit" className="w-full md:w-auto">
            Save
          </Button>
        </form>
      )}
    </>
  );
};

export default AddCategoryForm;
