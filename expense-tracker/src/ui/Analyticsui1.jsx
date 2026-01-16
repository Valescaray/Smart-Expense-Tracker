/* eslint-disable react/prop-types */

function Analyticsui1({ title, children }) {
  return (
    <div className="flex justify-between gap-5 p-3">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <div className="flex justify-between gap-2">{children}</div>
    </div>
  );
}

export default Analyticsui1;
