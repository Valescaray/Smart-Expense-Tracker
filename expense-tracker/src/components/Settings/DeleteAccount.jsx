import { MdDelete } from "react-icons/md";

function DeleteAccount() {
  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg col-start-3 col-end-4 row-span-1">
      <div className="flex justify-start items-center gap-3 p-2 ">
        <MdDelete className="text-red-600 text-lg" />
        <h1 className="font-semibold text-red-600">Delete account</h1>
      </div>
    </div>
  );
}

export default DeleteAccount;
