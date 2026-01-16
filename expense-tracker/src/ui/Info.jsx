/* eslint-disable react/prop-types */
function Info({ title, children, className }) {
  return (
    <div className={`border-b-[0.5px] border-gray-300 ${className} `}>
      <h1 className="text-gray-400">{title}</h1>
      {children}
    </div>
  );
}

export default Info;
