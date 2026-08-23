function SearchBar({
  searchTerm,
  locationFilter,
  locations,
  setSearchTerm,
  setLocationFilter,
  clearFilters,
}) {
  return (
    <section className="filter-panel">
      <div className="filter-field search-field">
        <label htmlFor="jobSearch">
          Search Jobs
        </label>

        <input
          id="jobSearch"
          type="text"
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
          placeholder="Search by title, company or location"
        />
      </div>

      <div className="filter-field">
        <label htmlFor="locationFilter">
          Location
        </label>

        <select
          id="locationFilter"
          value={locationFilter}
          onChange={(event) =>
            setLocationFilter(event.target.value)
          }
        >
          <option value="All">
            All Locations
          </option>

          {locations.map((location) => (
            <option
              value={location}
              key={location}
            >
              {location}
            </option>
          ))}
        </select>
      </div>

      <button
        className="clear-filter-button"
        type="button"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </section>
  );
}

export default SearchBar;  