import { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

type OrderProduct = {
  id: number
  quantidade: number
  subTotal: number
  order: {
    id: number
    dataPedido: string
    status: string
    total: number
    client: {
      nome: string
    }
  }
}


export function OrdersTable() {
  const [items, setItems] = useState<OrderProduct[]>([])

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("https://java-store-production.up.railway.app/order-products")
        if (!response.ok) throw new Error("Falha ao carregar pedidos")
        const data: OrderProduct[] = await response.json()
        setItems(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error("Erro ao buscar pedidos:", error)
        setItems([])
      }
    }

    fetchOrders()
  }, [])

    return(
        <Card>
             <CardHeader>
                  <CardTitle>Histórico de Pedidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Pedido ID</TableHead>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Data</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
              {items.map((item) => {
                const order = item.order
                return (
                  <TableRow key={`${order.id}-${item.id}`}>
                    <TableCell className="font-medium">#{order.id}</TableCell>
                    <TableCell>{order.client.nome}</TableCell>
                    <TableCell>{new Date(order.dataPedido).toLocaleDateString("pt-BR")}</TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-100 text-yellow-800">{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {order.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </TableCell>
                  </TableRow>
                )
              })}
              {items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-muted-foreground">
                    Nenhum pedido encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
          </Card>
    )
}