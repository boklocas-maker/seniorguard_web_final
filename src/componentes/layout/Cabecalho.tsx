import estilos from './Cabecalho.module.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAutenticacao } from '../../hooks/useAutenticacao'
import { ModalMensagem } from '../ModalMensagem'

export function Cabecalho(){

    const { usuario, sair } = useAutenticacao()
    const [exibirModal, setExibirModal] = useState(false)
    const [mensagemModal, setMensagemModal] = useState('')

    const navegacao = useNavigate()

    const deslogar = async () => {
        try {
            await sair()
            navegacao('/login')
        } catch (erro) {
            setMensagemModal(erro instanceof Error ? erro.message : 'Nao foi possivel sair.')
            setExibirModal(true)
        }
    }

    return(
        <header className={estilos.conteiner}>
            <h1 className={estilos.titulo}>SeniorGuard</h1>

            <nav className={estilos.menu}>
                <span className={estilos.usuario}>
                    Ola, {usuario?.nome || usuario?.email}
                </span>
                <Link className={estilos.link} to='/principal'>Inicio</Link>
                <Link className={estilos.link} to='/principal/sobre'>Sobre</Link>
                <button className={estilos.botaoSair} type='button' onClick={deslogar}>Sair</button>
            </nav>

            <ModalMensagem
                exibir={exibirModal}
                ocultar={() => setExibirModal(false)}
                titulo='Erro ao sair'
                texto={mensagemModal}
            />
        </header>
    )
}
