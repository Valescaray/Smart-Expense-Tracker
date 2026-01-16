/* eslint-disable react/prop-types */
function BudgetDivision({ label, Amount }) {
  return (
    <div className="border-[0.5px] border-green-300 w-[139px] h-20 flex flex-col items-center justify-center hover:border-[3px] ">
      <h1 className="text-gray-400">{label}</h1>
      <span>{Amount}</span>
    </div>
  );
}

export default BudgetDivision;
