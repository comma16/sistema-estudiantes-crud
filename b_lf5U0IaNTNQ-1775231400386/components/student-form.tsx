'use client'

import { useState, useEffect } from 'react'
import type { Student, StudentFormData } from '@/types/student'

interface StudentFormProps {
  student?: Student | null
  onSubmit: (data: StudentFormData) => void
  onCancel: () => void
}

const carreras = [
  'Ingeniería en Sistemas',
  'Administración de Empresas',
  'Contabilidad',
  'Derecho',
  'Medicina',
  'Arquitectura',
  'Psicología',
  'Ingeniería Civil',
]

export function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const [formData, setFormData] = useState<StudentFormData>({
    nombre: '',
    apellido: '',
    email: '',
    edad: 18,
    carrera: carreras[0],
    matricula: '',
    fechaIngreso: new Date().toISOString().split('T')[0],
  })

  useEffect(() => {
    if (student) {
      setFormData({
        nombre: student.nombre,
        apellido: student.apellido,
        email: student.email,
        edad: student.edad,
        carrera: student.carrera,
        matricula: student.matricula,
        fechaIngreso: student.fechaIngreso,
      })
    }
  }, [student])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'edad' ? parseInt(value) || 0 : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="nombre" className="block text-sm font-medium text-foreground">
            Nombre
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Ingrese el nombre"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="apellido" className="block text-sm font-medium text-foreground">
            Apellido
          </label>
          <input
            type="text"
            id="apellido"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Ingrese el apellido"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-foreground">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="correo@universidad.edu"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="edad" className="block text-sm font-medium text-foreground">
            Edad
          </label>
          <input
            type="number"
            id="edad"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
            required
            min={15}
            max={99}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="carrera" className="block text-sm font-medium text-foreground">
            Carrera
          </label>
          <select
            id="carrera"
            name="carrera"
            value={formData.carrera}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {carreras.map((carrera) => (
              <option key={carrera} value={carrera}>
                {carrera}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="matricula" className="block text-sm font-medium text-foreground">
            Matricula
          </label>
          <input
            type="text"
            id="matricula"
            name="matricula"
            value={formData.matricula}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="2024001"
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="fechaIngreso" className="block text-sm font-medium text-foreground">
            Fecha de Ingreso
          </label>
          <input
            type="date"
            id="fechaIngreso"
            name="fechaIngreso"
            value={formData.fechaIngreso}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          {student ? 'Actualizar' : 'Crear'} Estudiante
        </button>
      </div>
    </form>
  )
}
