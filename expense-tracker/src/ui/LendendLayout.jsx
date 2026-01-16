/* eslint-disable react/prop-types */
function LendendLayout({ children, className }) {
  return <div className={`flex ${className} gap-3 p-3 `}>{children}</div>;
}

export default LendendLayout;
