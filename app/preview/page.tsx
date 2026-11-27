import type { Metadata } from "next";
import { Walkthrough } from "@/components/Walkthrough";

export const metadata: Metadata = {
  title: "Walkthrough",
  description: "Buyer and seller screens from the Winsome shop, for Renuka to click through.",
};

export default function PreviewPage() {
  return <Walkthrough />;
}
