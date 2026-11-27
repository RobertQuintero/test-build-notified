
import { CorporateOverview } from "@/components/overview/corporateoverview";
import { Filings } from "@/components/overview/filings";
import { HeroBillboard } from "@/components/overview/herobillboard";
import { LatestEvents } from "@/components/overview/latestevents";
import { LatestNews } from "@/components/overview/latestnews";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
    <HeroBillboard />
    <CorporateOverview/>
    <LatestNews/>
    <LatestEvents/>
    <Filings/>
    </React.Fragment>
  );
}
