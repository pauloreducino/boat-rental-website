"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function FleetFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentType = searchParams.get("type") || ""
  const currentCapacity = searchParams.get("capacity") || ""
  const currentDate = searchParams.get("date") || ""

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/fleet?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/fleet")
  }

  const hasFilters = currentType || currentCapacity || currentDate

  return (
    <div className="mb-8 p-6 bg-card rounded-xl border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Filtros</h2>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" aria-hidden="true" />
            Limpar filtros
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="filter-type" className="block text-sm font-medium mb-2">
            Tipo de Embarcação
          </label>
          <Select id="filter-type" value={currentType} onChange={(e) => updateFilters("type", e.target.value)}>
            <option value="">Todos os tipos</option>
            <option value="Lancha">Lancha</option>
            <option value="Iate">Iate</option>
            <option value="Catamarã">Catamarã</option>
          </Select>
        </div>

        <div>
          <label htmlFor="filter-capacity" className="block text-sm font-medium mb-2">
            Capacidade
          </label>
          <Select
            id="filter-capacity"
            value={currentCapacity}
            onChange={(e) => updateFilters("capacity", e.target.value)}
          >
            <option value="">Qualquer capacidade</option>
            <option value="6">Até 6 pessoas</option>
            <option value="12">Até 12 pessoas</option>
            <option value="20">Até 20 pessoas</option>
            <option value="20+">Mais de 20 pessoas</option>
          </Select>
        </div>

        <div>
          <label htmlFor="filter-date" className="block text-sm font-medium mb-2">
            Data Desejada
          </label>
          <Input
            id="filter-date"
            type="date"
            value={currentDate}
            onChange={(e) => updateFilters("date", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>
      </div>
    </div>
  )
}
