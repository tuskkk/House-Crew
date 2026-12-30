import FilterBadge from "./FilterBadge";
import type { ActiveFilterGroup } from "../../../types/filters";

interface ActiveFiltersProps {
  filters: ActiveFilterGroup[];
}

export default function ActiveFilters({ filters }: ActiveFiltersProps) {
  const hasActiveFilters = filters.some(
    (filter) => filter.selectedOptions.length > 0,
  );

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <div className="flex flex-1 flex-wrap items-start justify-start gap-4">
      {filters.map(({ label, options, selectedOptions, onRemove }) =>
        selectedOptions.map((filter) => {
          const option = options.find((option) => option.id === filter);

          return (
            <FilterBadge
              key={`${label}-${filter}`}
              filterName={option?.name ?? filter}
              label={label}
              onClick={() => onRemove(filter)}
            />
          );
        }),
      )}
    </div>
  );
}
