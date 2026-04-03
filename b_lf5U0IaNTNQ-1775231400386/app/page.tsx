'use client'

import { useState } from 'react'
import { useStudents } from '@/hooks/use-students'
import { StudentTable } from '@/components/student-table'
import { StudentForm } from '@/components/student-form'
import { Modal } from '@/components/modal'
import { DeleteConfirmModal } from '@/components/delete-confirm-modal'
import type { Student, StudentFormData } from '@/types/student'

export default function StudentsPage() {
  const { students, isLoading, addStudent, updateStudent, deleteStudent } = useStudents()
  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredStudents = students.filter(
    (student) =>
      student.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.matricula.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddNew = () => {
    setSelectedStudent(null)
    setIsFormModalOpen(true)
  }

  const handleEdit = (student: Student) => {
    setSelectedStudent(student)
    setIsFormModalOpen(true)
  }

  const handleDelete = (id: string) => {
    const student = students.find((s) => s.id === id)
    if (student) {
      setStudentToDelete(student)
      setIsDeleteModalOpen(true)
    }
  }

  const handleConfirmDelete = () => {
    if (studentToDelete) {
      deleteStudent(studentToDelete.id)
      setStudentToDelete(null)
      setIsDeleteModalOpen(false)
    }
  }

  const handleFormSubmit = (data: StudentFormData) => {
    if (selectedStudent) {
      updateStudent(selectedStudent.id, data)
    } else {
      addStudent(data)
    }
    setIsFormModalOpen(false)
    setSelectedStudent(null)
  }

  const handleFormCancel = () => {
    setIsFormModalOpen(false)
    setSelectedStudent(null)
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Cargando estudiantes...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Sistema de Gestion de Estudiantes
          </h1>
          <p className="mt-2 text-muted-foreground">
            Administra la informacion de los estudiantes de manera eficiente
          </p>
        </header>

        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Buscar estudiantes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              onClick={handleAddNew}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Nuevo Estudiante
            </button>
          </div>

          <StudentTable
            students={filteredStudents}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <div className="border-t border-border px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Mostrando {filteredStudents.length} de {students.length} estudiantes
            </p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isFormModalOpen}
        onClose={handleFormCancel}
        title={selectedStudent ? 'Editar Estudiante' : 'Nuevo Estudiante'}
      >
        <StudentForm
          student={selectedStudent}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      </Modal>

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        studentName={
          studentToDelete
            ? `${studentToDelete.nombre} ${studentToDelete.apellido}`
            : ''
        }
      />
    </main>
  )
}
