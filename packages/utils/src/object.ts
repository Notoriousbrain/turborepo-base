export const deepClone = <T>(obj: T): T => {
  if (typeof structuredClone === "function") return structuredClone(obj);
  return JSON.parse(JSON.stringify(obj));
};

export const cleanObject = <T extends Record<string, unknown>>(
  obj: T
): Partial<T> => {
  const entries = Object.entries(obj).filter(([_, v]) => v != null && v !== "");
  return Object.fromEntries(entries) as Partial<T>;
};
