import type { FieldValue, Timestamp } from 'firebase/firestore'

// Entidade salva na coleção "remedios" do Firestore
export type Remedio = {
    id?: string
    usuarioId: string
    nome: string
    data: string
    horario: string
    criadoEm: Timestamp | FieldValue
}
