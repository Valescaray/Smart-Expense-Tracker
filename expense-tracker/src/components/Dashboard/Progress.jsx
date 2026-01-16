import { useState, useMemo } from "react";
import Budget from "@/ui/Budget";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function Progress() {
  const [selectedBudget, setSelectedBudget] = useState(null);

  const budgets = useMemo(
    () => [
      {
        id: "products",
        img: "src/assets/pizza-slice-svgrepo-com.svg",
        progressClass: "w-40",
        name: "Products",
        spent: 3000,
        left: 1300,
        limit: 5000,
        progressBg: "bg-purple-400",
        cardBg: "bg-blue-200",
      },
      {
        id: "home",
        img: "src/assets/key-svgrepo-com.svg",
        progressClass: "w-12",
        name: "Home",
        spent: 1650,
        left: 1200,
        limit: 5000,
        progressBg: "bg-pink-300",
        cardBg: "bg-pink-100",
      },
    ],
    []
  );

  const currency = (value) => `₦${value.toLocaleString()}`;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-1 col-end-2 row-start-4 row-end-5 ">
      <h1 className="text-xl font-bold">Progress in my financial goal</h1>
      <div className="grid grid-cols-2 gap-4 mt-4 items-center">
        {budgets.map((b) => (
          <div
            key={b.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedBudget(b)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setSelectedBudget(b);
            }}
            className="cursor-pointer transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded-lg"
          >
            <Budget
              img={b.img}
              progress={b.progressClass}
              product={b.name}
              spent={currency(b.spent)}
              left={currency(b.left)}
              pbg={b.progressBg}
              limit={currency(b.limit)}
              dbg={b.cardBg}
            />
          </div>
        ))}
      </div>

      {selectedBudget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedBudget(null)}
          />
          <div className="relative z-10 w-full max-w-lg px-4">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    <img
                      src={selectedBudget.img}
                      alt="icon"
                      className="h-6 w-6"
                    />
                  </span>
                  {selectedBudget.name}
                </CardTitle>
                <CardDescription>
                  Detailed view of your budget progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-lg border p-3">
                    <div className="text-sm text-muted-foreground">Limit</div>
                    <div className="text-lg font-semibold">
                      {currency(selectedBudget.limit)}
                    </div>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="text-sm text-muted-foreground">Spent</div>
                    <div className="text-lg font-semibold text-rose-600">
                      {currency(selectedBudget.spent)}
                    </div>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="text-sm text-muted-foreground">Left</div>
                    <div className="text-lg font-semibold text-emerald-600">
                      {currency(selectedBudget.left)}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Progress
                    </span>
                    <span className="text-sm font-medium">
                      {Math.min(
                        100,
                        Math.round(
                          (selectedBudget.spent / selectedBudget.limit) * 100
                        )
                      )}
                      %
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className={`${selectedBudget.progressBg} h-2 rounded-full`}
                      style={{
                        width: `${Math.min(
                          100,
                          (selectedBudget.spent / selectedBudget.limit) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-sm font-medium mb-2">
                    Recent activity
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center justify-between rounded-md border p-2">
                      <span className="text-muted-foreground">Grocery run</span>
                      <span className="font-medium">- {currency(850)}</span>
                    </li>
                    <li className="flex items-center justify-between rounded-md border p-2">
                      <span className="text-muted-foreground">
                        Household items
                      </span>
                      <span className="font-medium">- {currency(420)}</span>
                    </li>
                    <li className="flex items-center justify-between rounded-md border p-2">
                      <span className="text-muted-foreground">
                        Subscription
                      </span>
                      <span className="font-medium">- {currency(199)}</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="justify-between gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setSelectedBudget(null)}
                >
                  Close
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline">Adjust limit</Button>
                  <Button>Add expense</Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

export default Progress;
