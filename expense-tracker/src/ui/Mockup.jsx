import Budget from "./Budget";

function Mockup() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 mt-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Discover Our Amazing App
      </h1>
      <p className="text-lg text-gray-600 text-center max-w-2xl mb-8">
        Experience the simplicity and efficiency of our app, designed to make
        your life easier. Check out the preview below!
      </p>
      <div className="relative w-72 h-[510px] bg-gray-200 rounded-3xl shadow-lg p-4">
        {/* Phone Frame */}
        <div className="absolute inset-0 border-2 border-gray-800 rounded-3xl"></div>
        {/* Screen */}
        <div className="relative h-full w-full bg-white rounded-2xl overflow-hidden flex flex-col gap-3 px-3">
          {/* Simulated App Content */}

          <div className="flex mt-3  gap-7">
            <h1>Limits for categories</h1>
            <span className="underline text-orange-300">View all</span>
          </div>

          <div className="flex border-[0.5px] h-8 w-[160px] items-center px-2  gap-[12px] text-sm rounded-md">
            <h1 className="inline">personal budget</h1>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </span>
          </div>
          <Budget
            img="src\assets\pizza-slice-svgrepo-com.svg"
            progress="w-40"
            product="Products"
            spent="$3,000"
            left="$1,300"
            pbg="bg-purple-400"
            limit="$5,000"
            dbg="bg-blue-200"
          />
          <Budget
            img="src\assets\key-svgrepo-com.svg"
            progress="w-12"
            product="Home"
            spent="$1,650"
            left="$1,200"
            pbg="bg-pink-300"
            limit="$5,000"
            dbg="bg-pink-100"
          />
          <Budget
            img="src\assets\heart-pulse-svgrepo-com.svg"
            progress="w-20"
            product="Medicine"
            spent="$3,800"
            left="$350"
            pbg="bg-green-500"
            limit="$2,000"
            dbg="bg-green-100"
          />
          <button className="bg-orange-300 h-8">Add a new limit</button>
        </div>
      </div>
    </div>
  );
}

export default Mockup;
