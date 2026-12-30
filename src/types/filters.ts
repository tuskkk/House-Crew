export type FilterOption<T extends string = string> = {
  id: T;
  name: string;
};

export interface ActiveFilterGroup {
  label: string;
  options: FilterOption[];
  selectedOptions: string[];
  onRemove: (filter: string) => void;
}
