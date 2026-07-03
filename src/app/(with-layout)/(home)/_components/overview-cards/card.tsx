import { ArrowDownIcon, ArrowUpIcon } from "@/assets/icons";
import { cn } from "@/lib/utils";
import type { JSX, SVGProps } from "react";

type PropsType = {
  label: string;
  data: {
    value: number | string;
    growthRate: number;
  };
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
};

export function OverviewCard({ label, data, Icon }: PropsType) {
  const isDecreasing = data.growthRate < 0;

  return (
    <div className="rounded-[10px] bg-white p-4 shadow-1 dark:bg-gray-dark flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-dark-6 uppercase tracking-wider">
          {label}
        </span>
        <span className="text-xl font-bold text-dark dark:text-white leading-tight mt-1">
          {data.value}
        </span>
        <span
          className={cn(
            "text-xs font-semibold flex items-center gap-1 mt-1.5",
            isDecreasing ? "text-red" : "text-green",
          )}
        >
          {data.growthRate}%
          {isDecreasing ? (
            <ArrowDownIcon aria-hidden className="w-3 h-3" />
          ) : (
            <ArrowUpIcon aria-hidden className="w-3 h-3" />
          )}
        </span>
      </div>
      <Icon className="shrink-0" />
    </div>
  );
}
