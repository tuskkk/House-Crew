import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import CategoryForm from "./CategoryForm";
import Select from "../../../../ui/Select";
import { useTasks } from "../../../../../store/tasksStore";
import type {
  CategoryColor,
  CategorySuccessData,
} from "../../../../../types/category";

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

  const getNextCategoryColor = (): CategoryColor => {
    return (
      freeColors[0] ?? categoryColors[categories.length % categoryColors.length]
    );
  };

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

    color: z
      .union([z.enum(categoryColors), z.literal(""), z.null()])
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
      color: data.color ?? getNextCategoryColor(),
      tasks: [],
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
      successMessage={`The new category ${successData.categoryName} has been added successfully`}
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
              value={field.value ?? ""}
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

export default AddCategoryForm;
