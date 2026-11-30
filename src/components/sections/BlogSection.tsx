"use client";

import { SparksCarousel, type SparkItem } from "@/components/ui/sparks-carousel";

// Sample data for the carousel
const sparksData: SparkItem[] = [
  {
    id: 1,
    imageSrc: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=900&auto=format&fit=crop&q=60",
    title: "The Future of AI Agents in Enterprise RPA",
    count: 19,
    countLabel: "MIN READ",
  },
  {
    id: 2,
    imageSrc: "https://plus.unsplash.com/premium_photo-1661284836545-3a6ec65fcffc?w=900&auto=format&fit=crop&q=60",
    title: "Scaling SaaS Infrastructure for Global Demand",
    count: 27,
    countLabel: "MIN READ",
  },
  {
    id: 3,
    imageSrc: "https://images.unsplash.com/photo-1696960181433-68ca79ac8149?w=900&auto=format&fit=crop&q=60",
    title: "Smart contracts: Make the smart decision",
    count: 36,
    countLabel: "MIN READ",
  },
  {
    id: 4,
    imageSrc: "https://images.unsplash.com/photo-1695390837115-408e49a2041e?w=900&auto=format&fit=crop&q=60",
    title: "Staking Coins: Pick up a stake",
    count: 18,
    countLabel: "MIN READ",
  },
  {
    id: 5,
    imageSrc: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=280&h=160&fit=crop",
    title: "Web3 Infrastructure: The new frontier",
    count: 42,
    countLabel: "MIN READ",
  },
  {
    id: 6,
    imageSrc: "https://images.unsplash.com/photo-1534951009808-766178b47a4f?w=900&auto=format&fit=crop&q=60",
    title: "Decentralized Finance (DeFi): Beyond the banks",
    count: 55,
    countLabel: "MIN READ",
  },
];

export function BlogSection() {
  return (
    <div className="w-full border-t border-border-dim bg-obsidian">
      <SparksCarousel
        title={<><span className="text-accent-orange opacity-50 mr-2">{"//"}</span>Engineering Blog.</>}
        subtitle="Curated insights and technical deep dives into our infrastructure."
        items={sparksData}
      />
    </div>
  );
}
