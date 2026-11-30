import estilos from './RotaProtegida.module.css'
import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAutenticacao } from '../hooks/useAutenticacao'

interface RotaProtegidaProps {
    children: ReactNode
}

// Só libera as páginas internas se houver um cuidador logado
export function RotaProtegida({ children }: RotaProtegidaProps) {

    const { usuario, carregando } = useAutenticacao()

    if (carregando) {
        return <p className={estilos.carregando}>Carregando...</p>
    }

    if (!usuario) {
        return <Navigate to='/login' replace />
    }

    return <>{children}</>
}
