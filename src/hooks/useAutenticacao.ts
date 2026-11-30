import { useContext } from 'react'
import { AutenticacaoContexto } from '../contextos/AutenticacaoContexto'

// Hook para acessar o usuário logado e as funções de entrar, cadastrar e sair
export function useAutenticacao() {

    const contexto = useContext(AutenticacaoContexto)

    if (!contexto) {
        throw new Error('useAutenticacao deve ser usado dentro do AutenticacaoProvider.')
    }

    return contexto
}
