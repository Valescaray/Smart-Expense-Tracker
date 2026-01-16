/* eslint-disable react/prop-types */
function Budget({ img, progress, product, spent, pbg, limit, left, dbg }) {
  return (
    <div className={`${dbg} px-3 py-2 rounded-lg flex flex-col gap-2`}>
      {/* product container */}

      <div className="flex justify-between ">
        {/* product-list */}
        <div
          className="flex gap-2
    "
        >
          <div className="w-10 h-10 bg-white  rounded-full flex items-center justify-center">
            <img src={img} alt="pizza" />
          </div>
          <div>
            <h1>{product}</h1>
            <h1 className="text-sm font-bold">
              <span className="text-gray-700">Limit: {limit} </span>
            </h1>
          </div>
        </div>

        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            />
          </svg>
        </div>
        {/* product-list */}
      </div>

      <div className="bg-white h-1 w-30 rounded-md">
        {/* progress-bar */}
        <div className={` ${pbg} ${progress} h-1 rounded-md`}></div>
        {/* progress-bar */}
      </div>

      <div className="flex justify-between text-sm">
        <span>spent: {spent}</span>
        <span>left: {left}</span>
      </div>

      {/* product container */}
    </div>
  );
}

export default Budget;
