/* eslint-disable react/prop-types */
function Stats({ title, amount, percentage, className }) {
  return (
    <div className="flex gap-2 ">
      <div
        className={`border-1 rounded-md ${className} h-[48px] w-[5px] pl-1 `}
      ></div>
      <div className="flex flex-col">
        <div className="flex justify-between gap-1">
          <h1 className="text-[12.5px] font-semibold">{title}</h1>
          <span className="text-green-500 text-sm">{percentage}</span>
        </div>
        <span className="text-sm text-gray-300">{amount}</span>
      </div>
    </div>
  );
}

export default Stats;
