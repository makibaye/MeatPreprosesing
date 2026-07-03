import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Distribution & Sales | MeatProcessing",
};

const mockSales = [
  { orderId: "ORD-2026-880", client: "Prime Cuts Distributors", weight: "1,200 kg", value: "$14,400", status: "Dispatched" },
  { orderId: "ORD-2026-881", client: "Gourmet Foods Ltd", weight: "450 kg", value: "$6,100", status: "Packing" },
  { orderId: "ORD-2026-882", client: "City Supermarket Chain", weight: "2,100 kg", value: "$23,500", status: "Scheduled" },
];

export default function SalesPage() {
  return (
    <>
      <Breadcrumb pageName="Distribution & Sales" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Fulfillment & Orders Dispatch</h3>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Order ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Client / Customer</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Total Weight</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Order Value</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Dispatch Status</th>
              </tr>
            </thead>
            <tbody>
              {mockSales.map((item, idx) => (
                <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                  <td className="px-4 py-4 text-dark dark:text-white font-medium">{item.orderId}</td>
                  <td className="px-4 py-4 text-dark-6">{item.client}</td>
                  <td className="px-4 py-4 text-dark-6">{item.weight}</td>
                  <td className="px-4 py-4 text-dark-6 font-bold">{item.value}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.status === "Dispatched"
                          ? "bg-green/10 text-green"
                          : item.status === "Packing"
                          ? "bg-blue-500/10 text-blue-500"
                          : "bg-gray-500/10 text-gray-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
