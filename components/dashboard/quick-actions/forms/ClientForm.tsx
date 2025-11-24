import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ClientForm(){
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    console.log("Teste")
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const payload = {
      email: formData.get("email"),
      name: formData.get("name"),
      phone: formData.get("phone"),
    }

    try{
      const response = await fetch('https://java-store-production.up.railway.app/clients', {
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
                      <DialogTitle>Adicionar Novo Cliente</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4">
                      <div className="grid gap-3">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" defaultValue="bruno.lima@example.com" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="name">Nome</Label>
                        <Input id="name" name="name" defaultValue="Bruno Lima" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="phone">Telefone</Label>
                        <Input id="phone" name="phone" defaultValue="(11) 98765-4321" />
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