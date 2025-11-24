import { CirclePlusIcon } from "lucide-react";
import { Button } from "../ui/button";

interface DashboardHeaderProps {
  handleToggle: () => void
}

export function DashboardHeader({ handleToggle }: DashboardHeaderProps) {
    return (
        <div className="w-full flex justify-between items-center gap-2 md:flex-row">
        <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">Dashboard</h1>
        <Button variant="outline" onClick={handleToggle}><CirclePlusIcon/> Criar Pedido</Button>
      </div>
    )
}