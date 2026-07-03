import { compactFormat } from "@/lib/format-number";
import { getOverviewData } from "../../fetch";
import { OverviewCard } from "./card";
import * as icons from "./icons";

export async function OverviewCardsGroup() {
  const { totalCattle, withdrawalHolds, coldRoomLots, qcFailures } = await getOverviewData();

  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 2xl:gap-7.5">
      <OverviewCard
        label="Total Active Cattle"
        data={{
          ...totalCattle,
          value: compactFormat(totalCattle.value),
        }}
        Icon={icons.Users}
      />

      <OverviewCard
        label="Active Withdrawal Holds"
        data={{
          ...withdrawalHolds,
          value: compactFormat(withdrawalHolds.value),
        }}
        Icon={icons.Views}
      />

      <OverviewCard
        label="Cold Room Lots"
        data={{
          ...coldRoomLots,
          value: compactFormat(coldRoomLots.value),
        }}
        Icon={icons.Product}
      />

      <OverviewCard
        label="Critical QC Rejections"
        data={{
          ...qcFailures,
          value: compactFormat(qcFailures.value),
        }}
        Icon={icons.Profit}
      />
    </div>
  );
}
