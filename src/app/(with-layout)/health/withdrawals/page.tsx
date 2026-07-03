"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface ActiveHold {
  id: string;
  medication: string;
  startDate: string;
  endDate: string;
  daysRemaining: number;
  status: string;
}

export default function WithdrawalHoldsPage() {
  const [activeHolds, setActiveHolds] = useState<ActiveHold[]>([]);

  useEffect(() => {
    const savedTreatments = localStorage.getItem("cattle_treatments");
    if (savedTreatments) {
      try {
        const parsed = JSON.parse(savedTreatments);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const holds: ActiveHold[] = [];

        parsed.forEach((t: any) => {
          const endDate = new Date(t.withdrawalEndDate);
          endDate.setHours(0, 0, 0, 0);

          const diffTime = endDate.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays > 0) {
            holds.push({
              id: t.id,
              medication: t.medication,
              startDate: t.date,
              endDate: t.withdrawalEndDate,
              daysRemaining: diffDays,
              status: "Active Hold",
            });
          }
        });

        setActiveHolds(holds);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <>
      <Breadcrumb pageName="Withdrawal Holds" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Active Withdrawal Period Holds</h3>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Animal ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Active Treatment</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Start Date</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Withdrawal End Date</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Days Remaining</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Hold Status</th>
              </tr>
            </thead>
            <tbody>
              {activeHolds.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-dark-6">
                    No active withdrawal holds. All animals are cleared for operations.
                  </td>
                </tr>
              ) : (
                activeHolds.map((w, idx) => (
                  <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                    <td className="px-4 py-4 text-dark dark:text-white font-medium">{w.id}</td>
                    <td className="px-4 py-4 text-dark-6">{w.medication}</td>
                    <td className="px-4 py-4 text-dark-6">{w.startDate}</td>
                    <td className="px-4 py-4 text-dark-6">{w.endDate}</td>
                    <td className="px-4 py-4 text-orange-500 font-bold">{w.daysRemaining} Days</td>
                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-full bg-red/10 text-red px-2.5 py-0.5 text-xs font-semibold">
                        {w.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
