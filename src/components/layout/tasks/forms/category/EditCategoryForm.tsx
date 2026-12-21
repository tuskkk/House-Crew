import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import CategoryForm from "./CategoryForm";
import Select from "../../../../ui/Select";
import { useTasks } from "../../../../../store/tasksStore";
import type {
  CategorySuccessData,
  TaskCategoryData,
} from "../../../../../types/category";

import { categoryColors } from "../../../../../constants/categoryColors";
import { categories } from "../../../../../data/mockTasks";

type EditCategoryFormProps = {
  closeForm: () => void;
  category: TaskCategoryData;
};

const EditCategoryForm = ({ closeForm, category }: EditCategoryFormProps) => {
  const [successData, setSuccessData] = useState<CategorySuccessData>({
    isSuccessShown: false,
    categoryName: null,
  });

  const updateCategory = useTasks((state) => state.updateCategory);

  const usedColors = categories.map((item) => item.color);

  const freeColors = categoryColors.filter(
    (color) => !usedColors.includes(color) || color === category.color,
  );

  const colorSelectOptions = freeColors.map((color) => ({
    label: "",
    value: color,
    color,
  }));

  const categorySchema = z.object({
    name: z
      .string()
      .min(3, "Category name must contain at least 3 characters")
      .max(32, "Category name is too long"),

    color: z.enum(categoryColors),
  });

  type EditCategoryFormInput = z.input<typeof categorySchema>;
  type EditCategoryFormData = z.output<typeof categorySchema>;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditCategoryFormInput, unknown, EditCategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category.name,
      color: category.color,
    },
  });

  const onSubmit = (data: EditCategoryFormData) => {
    updateCategory({
      id: category.id,
      name: data.name,
      color: data.color,
      tasks: category.tasks,
    });

    setSuccessData({
      isSuccessShown: true,
      categoryName: data.name,
    });

    setTimeout(() => {
      closeForm();
    }, 5000);
  };

  return (
    <CategoryForm
      successData={successData}
      successMessage={`Category ${successData.categoryName} has been updated successfully`}
      nameField={register("name")}
      nameError={errors.name?.message}
      colorError={errors.color?.message}
      onSubmit={handleSubmit(onSubmit)}
      colorField={
        <Controller
          name="color"
          control={control}
          render={({ field }) => (
            <Select
              label="Category color"
              options={colorSelectOptions}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              error={errors.color?.message}
            />
          )}
        />
      }
    />
  );
};

export default EditCategoryForm;
