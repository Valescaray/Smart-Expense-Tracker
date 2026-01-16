import { useMoveBack } from "../hooks/useMoveBack";

function PageNotFound() {
  const moveBack = useMoveBack();
  return (
    <div>
      <h1>The page you are looking for could not be found 😢</h1>
      <button
        className="b-3 w-30 h-10  shadow-sm bg-orange-400 rounded-full px-2 mt-2  "
        onClick={moveBack}
      >
        Move Back
      </button>
    </div>
  );
}

export default PageNotFound;
