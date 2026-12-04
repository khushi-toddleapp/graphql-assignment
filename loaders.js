import DataLoader from "dataloader";
import { statuses } from "./data.js";

export const createLoaders = () => ({
  statusById: new DataLoader(async (ids) => {
    console.log("statusById batch:", ids);

    return ids.map((id) => statuses.find((status) => status.id === id));
  }),
});
