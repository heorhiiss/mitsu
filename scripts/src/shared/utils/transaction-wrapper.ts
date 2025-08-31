import db from "../../db";

import { Transaction } from "../types/general";

type Db = typeof db | Transaction;

export function transactionWrapper<T extends any, TResult extends any>(fn: (data: T, database: Db) => TResult) {
  return async function (data: T, transaction?: Transaction) {
    if (transaction) {
      return fn(data, transaction);
    } else {
      return fn(data, db);
    }
  };
}
