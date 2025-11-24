import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

export function OrdersTable() {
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
                        <TableRow>
                          <TableCell className="font-medium">#3025</TableCell>
                          <TableCell>Carlos Pereira</TableCell>
                          <TableCell>15/07/2024</TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">Concluído</Badge>
                          </TableCell>
                          <TableCell className="text-right">R$ 150,00</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
          </Card>
    )
}