import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";

interface OrderBuilderProps {
  isOpen: boolean
}

export function OrderBuilder({ isOpen }: OrderBuilderProps){
    return(
        <Card className={`opacity-0 transition-opacity duration-300 ${isOpen && "opacity-100"}`}>
          <CardHeader>
            <CardTitle>Montar Novo Pedido</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
                  <div className="grid w-full max-w-sm items-center gap-3">
                <Label>Selecionar Cliente</Label>
                    <Input  placeholder="Pesquisar cliente..." />
                  </div>
                  <div className="grid w-full max-w-sm items-center gap-3">
                <Label>Adicionar Produto</Label>
                    <Input  placeholder="Pesquisar produto..." />
                  </div>
                <Separator />
                <CardDescription className="text-center">
                  Nenhum produto adicionado.
                </CardDescription>
                <Separator />
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>R$ 0,00</span>
                </div>
                <Button className="w-full gap-2">
                  Finalizar Pedido
                </Button>
          </CardContent>
        </Card>
    )
}