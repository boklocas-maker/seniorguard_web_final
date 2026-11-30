import { useEffect, useState, type ReactNode } from 'react'
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    type User
} from 'firebase/auth'
import { autenticacao } from '../firebase/firebase'
import { traduzirErroFirebase } from '../firebase/erros'
import type { Cuidador } from '../tipos/Cuidador'
import { AutenticacaoContexto } from './AutenticacaoContexto'

interface AutenticacaoProviderProps {
    children: ReactNode
}

// Converte o usuário do Firebase para a entidade Cuidador do projeto
function converterUsuario(usuarioFirebase: User): Cuidador {
    return {
        uid: usuarioFirebase.uid,
        nome: usuarioFirebase.displayName ?? '',
        email: usuarioFirebase.email ?? ''
    }
}

export const AutenticacaoProvider = ({ children }: AutenticacaoProviderProps) => {

    const [usuario, setUsuario] = useState<Cuidador | null>(null)
    const [carregando, setCarregando] = useState(true)

    // Observa a sessão do Firebase: mantém o usuário logado ao recarregar a página
    useEffect(() => {
        const cancelarObservador = onAuthStateChanged(
            autenticacao,
            (usuarioFirebase) => {
                setUsuario(usuarioFirebase ? converterUsuario(usuarioFirebase) : null)
                setCarregando(false)
            },
            (erro) => {
                traduzirErroFirebase(erro)
                setUsuario(null)
                setCarregando(false)
            }
        )

        return cancelarObservador
    }, [])

    const entrar = async (email: string, senha: string) => {
        try {
            await signInWithEmailAndPassword(autenticacao, email, senha)
        } catch (erro) {
            throw new Error(traduzirErroFirebase(erro))
        }
    }

    const cadastrar = async (nome: string, email: string, senha: string) => {
        try {
            const credencial = await createUserWithEmailAndPassword(autenticacao, email, senha)
            await updateProfile(credencial.user, { displayName: nome })
            setUsuario(converterUsuario(credencial.user))
        } catch (erro) {
            throw new Error(traduzirErroFirebase(erro))
        }
    }

    const sair = async () => {
        try {
            await signOut(autenticacao)
        } catch (erro) {
            throw new Error(traduzirErroFirebase(erro))
        }
    }

    return (
        <AutenticacaoContexto.Provider value={{ usuario, carregando, entrar, cadastrar, sair }}>
            {children}
        </AutenticacaoContexto.Provider>
    )
}
