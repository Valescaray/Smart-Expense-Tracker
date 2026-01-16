/* eslint-disable react/prop-types */
function BudgetMeter({ children, spentPercentage }) {
  return (
    <div className="flex flex-col gap-1 mt-5">
      {children}
      <div className="bg-white border-green-400 border-[0.5px] h-11 rounded-md shadow-sm relative">
        <div className="bg-green-400 h-11 rounded-md flex items-center  p-4 w-[56%] ">
          <div className="absolute flex justify-between w-full px-5">
            <span className="text-gray-200">{spentPercentage}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetMeter;
