import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Separator } from "../../ui/separator";
import { ClientCombobox } from "./ClientCombobox";
import { ProductCombobox } from "./ProductComboBox";

interface OrderBuilderProps {
  isOpen: boolean
}

type ProductOption = {
  value: string
  label: string
  price: number
}

export function OrderBuilder({ isOpen }: OrderBuilderProps){
    const [selectedProducts, setSelectedProducts] = useState<ProductOption[]>([])
    const [totalPrice, setTotalPrice] = useState(0)

    const handleAddProduct = (product: ProductOption) => {
      setSelectedProducts((prev) => [...prev, product])
      setTotalPrice((prev) => prev + product.price)
    }

    const [clientId, setClientId] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!clientId) {
      console.error("Selecione um cliente.")
      return
    }

    if (selectedProducts.length === 0) {
      console.error("Adicione pelo menos um produto.")
      return
    }

    try {
      const orderResponse = await fetch("https://java-store-production.up.railway.app/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: Number(clientId),
          dataPedido: new Date().toISOString(),
          status: "PENDENTE",
          total: totalPrice,
        }),
      })

      if (!orderResponse.ok) {
        throw new Error("Falha ao criar pedido")
      }

      const { id: orderId } = await orderResponse.json()

      const itemsResponse = await fetch("https://java-store-production.up.railway.app/order-products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            orderId: orderId,
            productId: Number(selectedProducts[0].value),
            quantidade: 1,
          })
      })

      if (!itemsResponse.ok) {
        throw new Error("Falha ao criar itens do pedido")
      }

      setSelectedProducts([])
      setTotalPrice(0)
      setClientId(null)
      
    } catch (error) {
      console.error("Erro ao finalizar pedido:", error)
    }
    } 

    return(
        <Card className={`opacity-0 transition-opacity duration-300 ${isOpen && "opacity-100"}`}>
          <CardHeader>
            <CardTitle>Montar Novo Pedido</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-8">
                <form onSubmit={(e) => {handleSubmit(e)}}>
                  <div className="grid w-full max-w-sm items-center gap-3">
                  <Label>Selecionar Cliente</Label>
                  <ClientCombobox setClientId={setClientId}/>
                </div>
                <div className="grid w-full max-w-sm items-center gap-3">
                  <Label>Adicionar Produto</Label>
                  <ProductCombobox onSelect={handleAddProduct}/>
                </div>
                <Separator />
                {selectedProducts.length === 0 ? (<CardDescription className="text-center">
                  Nenhum produto adicionado.
                </CardDescription>) : (
                  selectedProducts.map((product) => (
                    <div key={product.value} className="flex items-center justify-between">
                      <span>{product.label}</span>
                      <span>R$ {product.price.toFixed(2)}</span>
                    </div>
                  ))
                )}
                <Separator />
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>R$ {totalPrice.toFixed(2)}</span>
                </div>
                <Button type="submit" className="w-full gap-2">
                  Finalizar Pedido
                </Button>
                </form>
          </CardContent>
        </Card>
    )
}