import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compliance & Audits | MeatProcessing",
};

const mockAudits = [
  { auditId: "AUD-2026-01", standard: "HACCP Principles", date: "2026-06-20", score: "98/100", status: "Passed" },
  { auditId: "AUD-2026-02", standard: "USDA Food Safety Inspection", date: "2026-06-25", score: "Passed", status: "Passed" },
  { auditId: "AUD-2026-03", standard: "Traceability Check Audit", date: "2026-06-28", score: "100%", status: "Passed" },
];

export default function CompliancePage() {
  return (
    <>
      <Breadcrumb pageName="Compliance & Audits" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Food Safety & Quality Compliance Records</h3>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Audit ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Compliance Standard</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Audit/Inspection Date</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Result / Score</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockAudits.map((item, idx) => (
                <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                  <td className="px-4 py-4 text-dark dark:text-white font-medium">{item.auditId}</td>
                  <td className="px-4 py-4 text-dark-6">{item.standard}</td>
                  <td className="px-4 py-4 text-dark-6">{item.date}</td>
                  <td className="px-4 py-4 text-dark-6 font-bold">{item.score}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-full bg-green/10 text-green px-2.5 py-0.5 text-xs font-semibold">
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
