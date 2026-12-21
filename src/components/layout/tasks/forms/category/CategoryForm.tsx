import type { ReactNode } from "react";
import type { useForm, UseFormRegisterReturn } from "react-hook-form";
import Button from "../../../../ui/Button";
import Input from "../../../../ui/Input";
import AlertModel from "../../../../ui/alerts/AlertModel";
import type { CategorySuccessData } from "../../../../../types/category";

type CategoryFormProps = {
  successData: CategorySuccessData;
  nameField: UseFormRegisterReturn<"name">;
  nameError?: string;
  colorField: ReactNode;
  colorError?: string;
  successMessage: string;
  onSubmit: ReturnType<ReturnType<typeof useForm>["handleSubmit"]>;
};

const CategoryForm = ({
  successData,
  nameField,
  nameError,
  colorField,
  colorError,
  successMessage,
  onSubmit,
}: CategoryFormProps) => {
  if (successData.isSuccessShown) {
    return <AlertModel alertType="success" title={successMessage} />;
  }

  return (
    <form
      className="w-full flex flex-col items-center justify-between md:gap-4 md:flex-row"
      onSubmit={onSubmit}
    >
      <div className="h-26 w-full md:flex-1">
        <Input label="Category name" {...nameField} />
        <p className="h-4 text-xs text-overdue pt-1.5">{nameError}</p>
      </div>
      <div className="h-26 w-full md:flex-1">
        {colorField}
        <p className="h-4 text-xs text-overdue pt-1.5">{colorError}</p>
      </div>
      <Button type="submit" className="w-full md:w-auto">
        Save
      </Button>
    </form>
  );
};

export default CategoryForm;
