export interface Student {
  id: string
  nombre: string
  apellido: string
  email: string
  edad: number
  carrera: string
  matricula: string
  fechaIngreso: string
}

export type StudentFormData = Omit<Student, 'id'>
