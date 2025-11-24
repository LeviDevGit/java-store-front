import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProductForm(){
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const payload = {
      email: formData.get("email"),
      nome: formData.get("nome"),
      descricao: formData.get("descricao"),
      estoque: formData.get("estoque"),
      preco: formData.get("preco"),
    }

    try{
      const response = await fetch('https://java-store-production.up.railway.app/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if(!response.ok){
        throw new Error('Failed to create client')
      }

    } catch (error) {
      console.error('Error creating client:', error)
    }
  }

    return(
      <DialogContent>
                        <form onSubmit={(e) => handleSubmit(e)}>
                        <DialogHeader>
                          <DialogTitle>Adicionar Novo Produto</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="nome">Nome</Label>
                            <Input id="nome" name="nome" defaultValue="Webcam Full HD" />
                          </div>
                          
                          <div className="grid gap-3">
                            <Label htmlFor="descricao">Descrição</Label>
                            <Input id="descricao" name="descricao" defaultValue="Microfone embutido" />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="estoque">Estoque</Label>
                            <Input id="estoque" name="estoque" defaultValue="50" />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="preco">Preço</Label>
                            <Input id="preco" name="preco" defaultValue="249.00" />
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