export function isBoltSafe(
  recommended: string,
  userSelected?: string
): boolean {
  if (!userSelected) return true;

  const order = ["M6", "M8", "M10"];

  return (
    order.indexOf(userSelected) >= order.indexOf(recommended)
  );
}