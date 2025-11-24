"use client"

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { OrderBuilder } from "@/components/dashboard/order-builder/OrderBuilder";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { QuickActions } from "@/components/dashboard/quick-actions/QuickActions";
import { useState } from "react";

export default function Home() {
  const [orderBuilderToggle, setOrderBuilderToggle] = useState(true);

  const handleToggle = () => {
    setOrderBuilderToggle(!orderBuilderToggle);
  }

  return (
    <div className="w-fit h-full flex flex-col items-center justify-start px-8 gap-4 pt-10">
      <DashboardHeader handleToggle={handleToggle}/>
      <div className="flex gap-4 items-center justify-center w-full ">
        <div className="flex flex-col gap-4">
          <QuickActions/>
          <OrdersTable  />
        </div>
        <OrderBuilder isOpen={orderBuilderToggle}/>
      </div>
    </div>
  );
}
