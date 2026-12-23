export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function pad(n: number, len = 2) {
  return String(n).padStart(len, "0");
}
