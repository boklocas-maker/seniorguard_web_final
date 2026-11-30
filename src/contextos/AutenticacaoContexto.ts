import { createContext } from 'react'
import type { Cuidador } from '../tipos/Cuidador'

export interface AutenticacaoTipoContexto {
    usuario: Cuidador | null
    carregando: boolean
    entrar: (email: string, senha: string) => Promise<void>
    cadastrar: (nome: string, email: string, senha: string) => Promise<void>
    sair: () => Promise<void>
}

export const AutenticacaoContexto = createContext<AutenticacaoTipoContexto | undefined>(undefined)
