/* eslint-disable react/prop-types */
function Button({ children, className }) {
  return (
    <button className={`bg-yellow-500 h-8 rounded-md ${className} mt-2`}>
      {children}
    </button>
  );
}

export default Button;
