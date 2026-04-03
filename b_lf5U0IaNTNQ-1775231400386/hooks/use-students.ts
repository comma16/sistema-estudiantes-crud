'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Student, StudentFormData } from '@/types/student'

const STORAGE_KEY = 'students-crud-data'

const initialStudents: Student[] = [
  {
    id: '1',
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@universidad.edu',
    edad: 20,
    carrera: 'Ingeniería en Sistemas',
    matricula: '2024001',
    fechaIngreso: '2024-01-15',
  },
  {
    id: '2',
    nombre: 'María',
    apellido: 'González',
    email: 'maria.gonzalez@universidad.edu',
    edad: 22,
    carrera: 'Administración de Empresas',
    matricula: '2024002',
    fechaIngreso: '2024-01-15',
  },
  {
    id: '3',
    nombre: 'Carlos',
    apellido: 'Rodríguez',
    email: 'carlos.rodriguez@universidad.edu',
    edad: 21,
    carrera: 'Contabilidad',
    matricula: '2024003',
    fechaIngreso: '2024-02-01',
  },
]

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setStudents(JSON.parse(stored))
    } else {
      setStudents(initialStudents)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialStudents))
    }
    setIsLoading(false)
  }, [])

  const saveToStorage = useCallback((data: Student[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [])

  const addStudent = useCallback((data: StudentFormData) => {
    const newStudent: Student = {
      ...data,
      id: crypto.randomUUID(),
    }
    setStudents((prev) => {
      const updated = [...prev, newStudent]
      saveToStorage(updated)
      return updated
    })
    return newStudent
  }, [saveToStorage])

  const updateStudent = useCallback((id: string, data: StudentFormData) => {
    setStudents((prev) => {
      const updated = prev.map((student) =>
        student.id === id ? { ...student, ...data } : student
      )
      saveToStorage(updated)
      return updated
    })
  }, [saveToStorage])

  const deleteStudent = useCallback((id: string) => {
    setStudents((prev) => {
      const updated = prev.filter((student) => student.id !== id)
      saveToStorage(updated)
      return updated
    })
  }, [saveToStorage])

  const getStudent = useCallback((id: string) => {
    return students.find((student) => student.id === id)
  }, [students])

  return {
    students,
    isLoading,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudent,
  }
}
