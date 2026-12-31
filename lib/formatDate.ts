export function formatDate(value: string): string {
  if (!value) return "Editorial draft";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric",
    ...(value.includes("T") && { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short" }),
  }).format(new Date(value));
}
