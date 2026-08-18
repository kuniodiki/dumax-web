import React from "react";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeStats } from "@/components/sections/home-stats";
import { HomeSolutions } from "@/components/sections/home-solutions";
import { HomeProblems } from "@/components/sections/home-problems";
import { HomePlatform } from "@/components/sections/home-platform";
import { HomeTechnology } from "@/components/sections/home-technology";
import { HomeIndustries } from "@/components/sections/home-industries";
import { HomeDevices } from "@/components/sections/home-devices";
import { HomeSupport } from "@/components/sections/home-support";
import { HomeFinalCTA } from "@/components/sections/home-final-cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeStats />
      <HomeSolutions />
      <HomeProblems />
      <HomePlatform />
      <HomeTechnology />
      <HomeIndustries />
      <HomeDevices />
      <HomeSupport />
      <HomeFinalCTA />
    </>
  );
}
