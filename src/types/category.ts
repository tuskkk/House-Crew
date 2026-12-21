import { categoryColors } from "../constants/categoryColors";

export type CategoryColor = (typeof categoryColors)[number];

type Category = {
  id: string;
  name: string;
  color: CategoryColor;
};

type TaskCategoryItem = {
  id: string;
  category: Category;
  name: string;
};

type TaskCategoryItemInput = {
  id: string;
  category: Omit<Category, "color">;
  name: string;
};

type TaskCategoryData = {
  id: string;
  name: string;
  initiallyOpen?: boolean;
  color: CategoryColor;
  tasks: TaskCategoryItem[] | [];
};

type TaskCategoryInput = {
  id: string;
  name: string;
  initiallyOpen?: boolean;
  tasks: TaskCategoryItemInput[] | [];
};

type CategorySuccessData = {
  isSuccessShown: boolean;
  categoryName: string | null;
};

export type {
  Category,
  TaskCategoryItem,
  TaskCategoryData,
  TaskCategoryInput,
  CategorySuccessData,
};
