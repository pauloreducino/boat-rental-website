"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Search } from "lucide-react"

export function QuickSearch() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    date: "",
    type: "",
    capacity: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (formData.date) params.set("date", formData.date)
    if (formData.type) params.set("type", formData.type)
    if (formData.capacity) params.set("capacity", formData.capacity)
    router.push(`/fleet?${params.toString()}`)
  }

  return (
    <section className="py-12 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Encontre Sua Embarcação Ideal</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="search-date" className="block text-sm font-medium mb-2">
                Data
              </label>
              <Input
                id="search-date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <label htmlFor="search-type" className="block text-sm font-medium mb-2">
                Tipo
              </label>
              <Select
                id="search-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">Todos os tipos</option>
                <option value="Lancha">Lancha</option>
                <option value="Iate">Iate</option>
                <option value="Catamarã">Catamarã</option>
              </Select>
            </div>

            <div>
              <label htmlFor="search-capacity" className="block text-sm font-medium mb-2">
                Capacidade
              </label>
              <Select
                id="search-capacity"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              >
                <option value="">Qualquer</option>
                <option value="6">Até 6 pessoas</option>
                <option value="12">Até 12 pessoas</option>
                <option value="20">Até 20 pessoas</option>
                <option value="20+">Mais de 20 pessoas</option>
              </Select>
            </div>

            <div className="flex items-end">
              <Button type="submit" className="w-full" size="lg">
                <Search className="mr-2 h-5 w-5" aria-hidden="true" />
                Buscar
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
