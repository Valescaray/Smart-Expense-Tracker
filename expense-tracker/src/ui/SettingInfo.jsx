/* eslint-disable react/prop-types */
function SettingInfo({ children, className }) {
  return (
    <div className={`border-b-[0.5px] border-green-500 ${className}`}>
      {children}
    </div>
  );
}

export default SettingInfo;
