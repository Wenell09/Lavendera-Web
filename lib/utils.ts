export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function getGreeting(hour: number): string {
  if (hour >= 4 && hour <= 10) return "Selamat Pagi";
  if (hour >= 11 && hour <= 14) return "Selamat Siang";
  if (hour >= 15 && hour <= 17) return "Selamat Sore";
  return "Selamat Malam";
}
