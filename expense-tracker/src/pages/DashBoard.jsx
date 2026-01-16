import Transactions from "../components/Dashboard/Transactions";
import MonthlyBudgets from "../components/Dashboard/MonthlyBudgets";
import Progress from "../components/Dashboard/Progress";
import TopCategories from "../components/Dashboard/TopCategories";
import UserIntro from "../components/Dashboard/UserIntro";
import BudgetSummary from "../components/Dashboard/BudgetSummary";

function DashBoard() {
  return (
    <div className="grid grid-cols-[auto_auto] grid-rows-[auto_auto_180px_200px] gap-4 p-4 ">
      <UserIntro />
      <BudgetSummary />
      <TopCategories />
      <MonthlyBudgets />
      <Progress />
      <Transactions />
    </div>
  );
}

export default DashBoard;
