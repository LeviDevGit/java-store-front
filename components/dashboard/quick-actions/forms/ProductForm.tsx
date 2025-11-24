import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProductForm(){
    return(
      <DialogContent>
                        <form action="">
                        <DialogHeader>
                          <DialogTitle>Adicionar Novo Produto</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="name-1">Nome</Label>
                            <Input id="name-1" name="name" defaultValue="Webcam Full HD" />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="username-1">Descrição</Label>
                            <Input id="username-1" name="username" defaultValue="Microfone embutido" />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="username-1">Estoque</Label>
                            <Input id="username-1" name="username" defaultValue="50" />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="username-1">Preço</Label>
                            <Input id="username-1" name="username" defaultValue="249.00" />
                          </div>
                        </div>
                        <DialogFooter className="sm:justify-end">
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button type="submit">Save changes</Button>
                        </DialogFooter>
                      </form>
                      </DialogContent>
    )
}