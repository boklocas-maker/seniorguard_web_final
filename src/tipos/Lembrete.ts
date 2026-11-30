import type { FieldValue, Timestamp } from 'firebase/firestore'

// Entidade salva na coleção "lembretes" do Firestore
export type Lembrete = {
    id?: string
    usuarioId: string
    descricao: string
    criadoEm: Timestamp | FieldValue
}
