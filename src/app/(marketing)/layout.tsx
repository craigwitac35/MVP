import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recovery App — Track Your Journey",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex min-h-screen flex-col">{children}</div>;
}
