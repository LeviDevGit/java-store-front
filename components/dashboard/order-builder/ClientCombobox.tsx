import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

type ApiClient = {
  id: number
  nome: string
  email: string
  telefone: string
}

type ClientOption = {
  value: string
  label: string
}

interface ClientComboboxProps {
  setClientId: React.Dispatch<React.SetStateAction<string | null>>
}

export function ClientCombobox({ setClientId }: ClientComboboxProps) {
    const [clients, setClients] = useState<ClientOption[]>([])
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")

    useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await fetch("https://java-store-production.up.railway.app/clients")
        if (!response.ok) throw new Error("Falha ao carregar clientes")
        const data = await response.json()
        setClients(
          (Array.isArray(data) ? data : []).map((client: ApiClient) => ({
            value: String(client.id),
            label: client.nome ?? "Sem nome",
          })),
        )
        console.log(data)
      } catch (error) {
        console.error(error)
        setClients([])
      } 
    }

    fetchClients()
   
  }, [])

const selectedClient = clients.find((client) => client.value === value)

    return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {selectedClient ? selectedClient.label : "Selecionar cliente..."}
          <ChevronsUpDownIcon className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Pesquisar cliente.." className="h-9" />
          <CommandList>
            <CommandEmpty>Nenhum cliente encontrado.</CommandEmpty>
            <CommandGroup>
              {clients.map((client) => (
                  <CommandItem
                    key={client.value}
                    value={client.value}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue)
                      setClientId(currentValue === value ? null : currentValue)
                      setOpen(false)
                    }}
                  >
                    {client.label}
                    <CheckIcon className={cn("ml-auto h-4 w-4", value === client.value ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    )
}