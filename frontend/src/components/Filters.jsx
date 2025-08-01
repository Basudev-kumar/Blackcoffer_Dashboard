import React from 'react';
import Select from 'react-select';
import { Filter, X } from 'lucide-react';

const Filters = ({ filters, onFilterChange, filterOptions, onClearFilters }) => {
  const customSelectStyles = {
    control: (provided, state) => ({
      ...provided,
      border: '1px solid #D1D5DB',
      borderRadius: '0.5rem',
      padding: '0.25rem',
      boxShadow: state.isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none',
      borderColor: state.isFocused ? '#3B82F6' : '#D1D5DB',
      '&:hover': {
        borderColor: '#9CA3AF'
      }
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected 
        ? '#3B82F6' 
        : state.isFocused 
        ? '#EBF4FF' 
        : 'white',
      color: state.isSelected ? 'white' : '#374151',
      padding: '0.5rem 0.75rem',
      '&:hover': {
        backgroundColor: state.isSelected ? '#3B82F6' : '#EBF4FF'
      }
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: '#EEF2FF',
      borderRadius: '0.375rem'
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: '#3730A3',
      fontSize: '0.875rem'
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: '#3730A3',
      '&:hover': {
        backgroundColor: '#C7D2FE',
        color: '#1E1B4B'
      }
    })
  };

  const filterConfigs = [
    { key: 'end_year', label: 'End Year', options: filterOptions?.end_year || [] },
    { key: 'topic', label: 'Topics', options: filterOptions?.topic || [] },
    { key: 'sector', label: 'Sector', options: filterOptions?.sector || [] },
    { key: 'region', label: 'Region', options: filterOptions?.region || [] },
    { key: 'pestle', label: 'PEST', options: filterOptions?.pestle || [] },
    { key: 'source', label: 'Source', options: filterOptions?.source || [] },
    { key: 'country', label: 'Country', options: filterOptions?.country || [] }
  ];

  const handleFilterChange = (key, selectedOptions) => {
    const values = selectedOptions ? selectedOptions.map(option => option.value) : [];
    onFilterChange(key, values);
  };

  const getSelectedOptions = (key) => {
    const filterValues = filters[key] || [];
    return filterValues.map(value => ({ value, label: value }));
  };

  const hasActiveFilters = Object.values(filters).some(filter => 
    Array.isArray(filter) ? filter.length > 0 : filter
  );

  return (
    <div className="filter-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filterConfigs.map(({ key, label, options }) => (
          <div key={key} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {label}
              <span className="text-gray-500 ml-1">({options.length})</span>
            </label>
            <Select
              isMulti
              placeholder={`Select ${label.toLowerCase()}...`}
              options={options.map(option => ({ value: option, label: option }))}
              value={getSelectedOptions(key)}
              onChange={(selectedOptions) => handleFilterChange(key, selectedOptions)}
              styles={customSelectStyles}
              className="text-sm"
              classNamePrefix="react-select"
              isClearable={false}
              isSearchable={true}
              maxMenuHeight={200}
              noOptionsMessage={() => `No ${label.toLowerCase()} available`}
            />
          </div>
        ))}
      </div>

      {hasActiveFilters && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Active Filters:</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, values]) => 
              Array.isArray(values) && values.length > 0 ? (
                <div key={key} className="flex flex-wrap gap-1">
                  {values.map(value => (
                    <span 
                      key={`${key}-${value}`}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                    >
                      <span className="font-medium">{key}:</span>
                      {value}
                      <button
                        onClick={() => handleFilterChange(key, 
                          getSelectedOptions(key).filter(option => option.value !== value)
                        )}
                        className="hover:bg-blue-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : null
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Filters;