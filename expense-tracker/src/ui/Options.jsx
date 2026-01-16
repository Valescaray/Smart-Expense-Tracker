/* eslint-disable react/prop-types */
function Options({ options, value, onChange }) {
  return (
    <select 
      value={value} 
      onChange={onChange}
      className="p-1 border rounded-md text-sm border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
    >
      {options.map((option, i) => (
        <option value={option} key={i}>{option}</option>
      ))}
    </select>
  );
}

export default Options;
