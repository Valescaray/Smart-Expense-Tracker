/* eslint-disable react/prop-types */
function Legend({ title, className }) {
  return (
    <div className="flex justify-between gap-1 items-center">
      <div
        className={`border-1 rounded-full shadow-sm p-2 ${className} h-[0.5px] w-[0.5px]`}
      ></div>
      <h1 className="text-sm font-semibold text-gray-500 text-center">
        {title}
      </h1>
    </div>
  );
}

export default Legend;
