/* eslint-disable react/prop-types */

import { useState } from "react";
import { DateRangePicker } from "react-date-range";

function DateRangeFilter({ onDateChange }) {
  const [range, setRange] = useState([
    {
      startDate: new Date(2022, 0, 1), // default start
      endDate: new Date(2023, 0, 3), // default end
      key: "selection",
    },
  ]);

  const handleChange = (item) => {
    setRange([item.selection]);
    onDateChange(item.selection); // pass up to parent
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="font-bold mb-2">Select Date Range</h2>
      <DateRangePicker
        ranges={range}
        onChange={handleChange}
        moveRangeOnFirstSelection={false}
      />
    </div>
  );
}

export default DateRangeFilter;
