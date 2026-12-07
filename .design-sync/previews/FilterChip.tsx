import { FilterChip, FilterChipGroup } from '@anser/ui';

export const CallFilters = () => (
  <FilterChipGroup label="Show calls">
    <FilterChip label="All" count={38} pressed />
    <FilterChip label="Booked" count={11} />
    <FilterChip label="Message taken" count={9} />
    <FilterChip label="Question" count={14} />
    <FilterChip label="Handed over" count={3} />
  </FilterChipGroup>
);

export const NoCount = () => (
  <FilterChipGroup label="Show callers">
    <FilterChip label="Everyone" pressed />
    <FilterChip label="Rang more than once" />
  </FilterChipGroup>
);
