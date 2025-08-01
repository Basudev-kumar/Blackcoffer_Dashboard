import React from 'react';
import PropTypes from 'prop-types';

const ChartContainer = ({ 
  title, 
  icon: Icon, 
  children, 
  className = "", 
  ariaLabel 
}) => {
  return (
    <div 
      className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 animate-slide-up ${className}`}
      aria-label={ariaLabel}
      role="region"
    >
      <div className="flex items-center gap-2 mb-4">
        {Icon && <Icon className="w-5 h-5 text-blue-600" aria-hidden="true" />}
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="h-64 sm:h-80" aria-live="polite">
        {children}
      </div>
    </div>
  );
};

ChartContainer.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  ariaLabel: PropTypes.string
};

export default ChartContainer;