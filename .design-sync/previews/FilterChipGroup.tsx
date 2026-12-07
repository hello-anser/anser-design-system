import { FilterChip, FilterChipGroup } from '@anser/ui';

export const Row = () => (
  <FilterChipGroup label="Show bookings">
    <FilterChip label="Coming up" count={6} pressed />
    <FilterChip label="Cancelled" count={2} />
  </FilterChipGroup>
);
