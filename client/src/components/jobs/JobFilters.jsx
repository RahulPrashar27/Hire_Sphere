import Button from '../common/Button';
import { inputClass } from '../common/FormField';
import { MapPinIcon, SearchIcon } from '../common/Icons';

const JobFilters = ({ filters, onChange, onClear }) => (
  <div className="hs-filter-bar stack-3">
    <div className="layout-grid layout-grid-1 layout-grid-sm-2 layout-grid-lg-4 gap-3">
      <div className="position-relative col-span-sm-2">
        <SearchIcon className="icon-size-4 text-secondary position-absolute icon-offset-search" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value, page: 1 })}
          placeholder="Search job title, company, or skills..."
          className={`${inputClass} ps-5`}
        />
      </div>

      <div className="position-relative">
        <MapPinIcon className="icon-size-4 text-secondary position-absolute icon-offset-search" />
        <input
          type="text"
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value, page: 1 })}
          placeholder="Location (e.g. Bengaluru, Remote)"
          className={`${inputClass} ps-5`}
        />
      </div>

      <select
        value={filters.jobType}
        onChange={(e) => onChange({ jobType: e.target.value, page: 1 })}
        className={inputClass}
      >
        <option value="">All Job Types</option>
        <option value="Full-Time">Full-Time</option>
        <option value="Part-Time">Part-Time</option>
        <option value="Internship">Internship</option>
        <option value="Contract">Contract</option>
        <option value="Remote">Remote</option>
      </select>
    </div>

    <div className="layout-grid layout-grid-1 layout-grid-sm-2 layout-grid-lg-5 gap-3 align-items-center">
      <select
        value={filters.experience}
        onChange={(e) => onChange({ experience: e.target.value, page: 1 })}
        className={inputClass}
      >
        <option value="">All Experience Levels</option>
        <option value="Entry Level">Entry Level</option>
        <option value="1-3 Years">1-3 Years</option>
        <option value="3-5 Years">3-5 Years</option>
        <option value="5+ Years">5+ Years</option>
      </select>

      <input
        type="number"
        min="0"
        value={filters.minSalary}
        onChange={(e) => onChange({ minSalary: e.target.value, page: 1 })}
        placeholder="Min Salary"
        className={inputClass}
      />

      <input
        type="number"
        min="0"
        value={filters.maxSalary}
        onChange={(e) => onChange({ maxSalary: e.target.value, page: 1 })}
        placeholder="Max Salary"
        className={inputClass}
      />

      <select
        value={filters.sort}
        onChange={(e) => onChange({ sort: e.target.value, page: 1 })}
        className={inputClass}
      >
        <option value="recent">Sort: Recently Posted</option>
        <option value="salary_high">Sort: Salary High to Low</option>
        <option value="salary_low">Sort: Salary Low to High</option>
        <option value="deadline">Sort: Earliest Deadline</option>
      </select>

      <Button variant="secondary" onClick={onClear} className="w-100">
        Clear Filters
      </Button>
    </div>
  </div>
);

export default JobFilters;
