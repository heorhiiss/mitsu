import db from "../../db";
import { Transaction } from "../types/general";

export const transaction = (fn: (transaction: Transaction) => Promise<void>) => {
  return db.transaction(fn);
};
