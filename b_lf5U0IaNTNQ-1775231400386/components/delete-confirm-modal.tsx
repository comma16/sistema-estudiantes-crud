'use client'

import { Modal } from './modal'

interface DeleteConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  studentName: string
}

export function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  studentName,
}: DeleteConfirmModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Eliminacion">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          ¿Estas seguro de que deseas eliminar al estudiante{' '}
          <span className="font-medium text-foreground">{studentName}</span>? Esta
          accion no se puede deshacer.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-white hover:bg-destructive/90 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </Modal>
  )
}
