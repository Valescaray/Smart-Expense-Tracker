/* eslint-disable react/prop-types */
function Socials({ title }) {
  return (
    <div className="border-[0.5px] shadow-md bg-gray-300 rounded-lg w-[120px] h-[100px]  flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
      <h1 className="font-bold">{title}</h1>
    </div>
  );
}

export default Socials;
