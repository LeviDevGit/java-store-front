import { useEffect, useState } from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type ApiProduct = {
  id: number
  nome: string
  descricao: string
  estoque: number
  preco: number
}

type ProductOption = {
  value: string
  label: string
  price: number
}

interface ProductComboboxProps {
    onSelect: (product: ProductOption) => void
}

export function ProductCombobox({ onSelect }: ProductComboboxProps) {
  const [products, setProducts] = useState<ProductOption[]>([])
  const [selected, setSelected] = useState<ProductOption | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://java-store-production.up.railway.app/products")
        if (!response.ok) throw new Error("Falha ao carregar produtos")
        const data: ApiProduct[] = await response.json()
        setProducts(
        (Array.isArray(data) ? data : []).map((product) => ({
            value: String(product.id),
            label: product.nome,
            price: Number(product.preco ?? 0),
        })),
        )
      } catch (error) {
        console.error(error)
        setProducts([])
      }
    }

    fetchProducts()
  }, [])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-60 justify-between">
          {selected ? selected.label : "Selecionar produto..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-0">
        <Command>
          <CommandInput placeholder="Pesquisar produto..." className="h-9" />
          <CommandList>
            <CommandEmpty>Nenhum produto disponível.</CommandEmpty>
            <CommandGroup>
              {products.map((product) => (
                <CommandItem
                  key={product.value}
                  value={product.value}
                  onSelect={(currentValue) => {
                    const option = products.find((item) => item.value === currentValue)
                    if (!option) return
                    setSelected(option)
                    setProducts((prev) => prev.filter((item) => item.value !== currentValue))
                    onSelect?.(option)
                    setOpen(false)
                  }}
                >
                  {product.label}
                  <CheckIcon className={cn("ml-auto h-4 w-4", selected?.value === product.value ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}