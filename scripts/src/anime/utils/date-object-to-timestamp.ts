type DateObject = {
  year: number;
  month: number;
  day: number;
};

export const dateObjectToTimestamp = (date: DateObject | null) => {
  if (!date || !date.year || !date.month || !date.day) return null;

  return new Date(date.year, date.month - 1, date.day);
};
