export interface InfoRow {
  label: string;
  value: string | number;
}

export type InfoCardLayout = "split" | "stacked";

export interface InfoGroup {
  label: string;
  rows: InfoRow[];
  image?: string;
}
