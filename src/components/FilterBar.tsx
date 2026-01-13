import { FilterType } from '../types'

interface FilterBarProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

function FilterBar({ currentFilter, onFilterChange }: FilterBarProps) {
  const filters: FilterType[] = ['all', 'active', 'completed']

  return (
    <div className="filter-bar">
      {filters.map(filter => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
