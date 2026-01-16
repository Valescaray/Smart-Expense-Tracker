import { FcComboChart } from "react-icons/fc";
import Button from "../../ui/Button";
function Report() {
  return (
    <div className="bg-white rounded-lg shadow-md grid col-start-1 col-end-2 row-start-1 row-end-2 ">
      <div className="flex items-center gap-4 p-5">
        <FcComboChart className="text-4xl" />
        <h1>
          Our web service provide an easy way to create your own analytical
          report
        </h1>
      </div>
      <Button className="text-center items-center w-[450px] m-5">
        Create an analytical report
      </Button>
    </div>
  );
}

export default Report;
