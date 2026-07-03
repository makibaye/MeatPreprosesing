import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Traceability | MeatProcessing",
};

export default function TraceabilityPage() {
  return (
    <>
      <Breadcrumb pageName="Traceability" />

      <div className="grid grid-cols-1 gap-9 lg:grid-cols-2">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
          <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Barcode / RFID Trace Search</h3>
          <p className="text-dark-6 text-sm mb-4">
            Enter a Primal cut barcode or carcass RFID tag to audit its lineage history.
          </p>

          <form className="space-y-4">
            <div>
              <label className="mb-2.5 block text-sm font-medium text-dark dark:text-white">
                Trace Code
              </label>
              <input
                type="text"
                placeholder="e.g. TRC-984-290"
                className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-5 py-3 text-dark outline-none transition focus:border-primary active:border-primary disabled:cursor-default dark:border-dark-3 dark:text-white"
              />
            </div>

            <button
              type="button"
              className="w-full bg-primary hover:bg-primary/95 text-white py-3 rounded-lg font-medium transition"
            >
              Trace Product History
            </button>
          </form>
        </div>

        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
          <h3 className="text-xl font-bold text-dark dark:text-white mb-4">Sample Trace Lineage</h3>
          <div className="relative border-l border-stroke pl-6 dark:border-dark-3 space-y-6">
            <div>
              <span className="absolute -left-2 top-1.5 size-4 rounded-full bg-green" />
              <h4 className="font-bold text-dark dark:text-white">Farm Origin</h4>
              <p className="text-sm text-dark-6">Green Valley Ranch (Cattle ID: CTL-2026-001)</p>
            </div>
            <div>
              <span className="absolute -left-2 top-[5.5rem] size-4 rounded-full bg-blue-500" />
              <h4 className="font-bold text-dark dark:text-white">Slaughter Run</h4>
              <p className="text-sm text-dark-6">2026-07-02 (Batch ID: BAT-2026-A1)</p>
            </div>
            <div>
              <span className="absolute -left-2 top-[10.5rem] size-4 rounded-full bg-orange-500" />
              <h4 className="font-bold text-dark dark:text-white">Cold Room Aging</h4>
              <p className="text-sm text-dark-6">Cold Room #2 (Aging Temp: 1.5°C, 3 days)</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
