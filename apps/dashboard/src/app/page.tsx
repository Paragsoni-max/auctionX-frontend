"use client";

import { Button } from "@repo/ui";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Button onClick={()=>console.log("Dashboard button clicked")}>Dashboard</Button>
    </div>
  );
}
