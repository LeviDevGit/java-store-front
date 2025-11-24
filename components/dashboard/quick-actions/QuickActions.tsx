import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { ClientForm } from "./forms/ClientForm";
import { ProductForm } from "./forms/ProductForm";
import { QuickActionsCard } from "./QuickActionsCard";
import { Button } from "@/components/ui/button";

export function QuickActions() {
    return(
        <div className="flex gap-4">
          <QuickActionsCard title="Clientes" description="Gerencie seus clientes e veja os mais recentes.">
            <Dialog>
              <DialogTrigger asChild>
                    <Button variant="secondary" className="w-full gap-2">
                        Adicionar Cliente
                  </Button>
                  </DialogTrigger>
                <ClientForm/>
              </Dialog>
          </QuickActionsCard>
            <QuickActionsCard title="Produtos" description="Adicione novos produtos ao seu inventário.">
                  <Dialog>
                      <DialogTrigger asChild>
                          <Button variant="secondary" className="w-full gap-2">
                        Adicionar Produto
                      </Button>
                        </DialogTrigger>
                      <ProductForm/>
                    </Dialog>
            </QuickActionsCard>
          </div>
    )
}