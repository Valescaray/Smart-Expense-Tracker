function Explore() {
  return (
    <div>
      <div className=" relative flex items-center justify-center mt-28 h-20 ">
        {/* SVG Circle */}
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
            />
          </svg>
        </div>

        {/* Line */}
        <div className="w-2 h-[1px] bg-gray-400"></div>

        {/* Text Container */}
        <div className="bg-gray-300 flex items-center rounded-md justify-center text-black px-2 py-1">
          <span className="inline"> A new way of managing your expenses</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-5xl ">Managing money, made simple</p>
      </div>

      <div className="flex items-center justify-center ">
        <div className="bg-gray-400 h-[1px] w-80 mt-5"></div>
      </div>

      <div className="flex items-center justify-center px-7 mt-8 gap-5">
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill=""
            className="size-14 fill-orange-500"
          >
            <path d="M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
            <path
              fillRule="evenodd"
              d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 14.625v-9.75ZM8.25 9.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM18.75 9a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V9.75a.75.75 0 0 0-.75-.75h-.008ZM4.5 9.75A.75.75 0 0 1 5.25 9h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75Z"
              clipRule="evenodd"
            />
            <path d="M2.25 18a.75.75 0 0 0 0 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 0 0-.75-.75H2.25Z" />
          </svg>
        </span>
        <div>
          <p>
            Expensify is a simple and secure way to manage your expenses. Get
            your finances in order with our smart and intuitive features.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Explore;
