import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventory & Warehouse | MeatProcessing",
};

const mockInventory = [
  { sku: "SKU-BF-CHUCK-01", description: "Beef Chuck Roll (Primal)", stock: "140 kg", location: "Chiller #1", status: "In Stock" },
  { sku: "SKU-BF-LOIN-02", description: "Beef Striploin 3x3 (Primal)", stock: "80 kg", location: "Chiller #1", status: "In Stock" },
  { sku: "SKU-BF-RIB-05", description: "Beef Ribeye Lip-on", stock: "60 kg", location: "Chiller #2 (Aging)", status: "Low Stock" },
  { sku: "SKU-BF-GROUND-12", description: "Ground Beef 80/20 (Retail)", stock: "320 kg", location: "Freezer #1", status: "In Stock" },
];

export default function InventoryPage() {
  return (
    <>
      <Breadcrumb pageName="Inventory & Warehouse" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Meat Primal & Retail Cut Inventory</h3>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">SKU Code</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Description</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Stock Quantity</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Storage Location</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Stock Level Status</th>
              </tr>
            </thead>
            <tbody>
              {mockInventory.map((item, idx) => (
                <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                  <td className="px-4 py-4 text-dark dark:text-white font-medium">{item.sku}</td>
                  <td className="px-4 py-4 text-dark-6">{item.description}</td>
                  <td className="px-4 py-4 text-dark-6">{item.stock}</td>
                  <td className="px-4 py-4 text-dark-6">{item.location}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.status === "In Stock"
                          ? "bg-green/10 text-green"
                          : "bg-orange-500/10 text-orange-500"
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
