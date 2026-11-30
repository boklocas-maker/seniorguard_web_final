import estilos from './Home.module.css'
import { useState, type FormEvent } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { banco } from '../firebase/firebase'
import { traduzirErroFirebase } from '../firebase/erros'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useAutenticacao } from '../hooks/useAutenticacao'
import type { Remedio } from '../tipos/Remedio'
import type { Lembrete } from '../tipos/Lembrete'

export function Home() {

    const { usuario } = useAutenticacao()

    const [nomeRemedio, setNomeRemedio] = useState('')
    const [dataRemedio, setDataRemedio] = useState('')
    const [horarioRemedio, setHorarioRemedio] = useState('')
    const [descricaoLembrete, setDescricaoLembrete] = useState('')

    const [exibirModal, setExibirModal] = useState(false)
    const [mensagemModal, setMensagemModal] = useState('')
    const [tituloModal, setTituloModal] = useState('')

    const cadastrarRemedio = async (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault()

        if (!usuario) {
            setTituloModal('Erro')
            setMensagemModal('Usuario nao esta logado.')
            setExibirModal(true)
            return
        }

        if (!nomeRemedio.trim() || !dataRemedio || !horarioRemedio) {
            setTituloModal('Campos obrigatorios')
            setMensagemModal('Preencha todos os campos do remedio.')
            setExibirModal(true)
            return
        }

        try {
            const novoRemedio: Remedio = {
                usuarioId: usuario.uid,
                nome: nomeRemedio.trim(),
                data: dataRemedio,
                horario: horarioRemedio,
                criadoEm: serverTimestamp()
            }

            await addDoc(collection(banco, 'remedios'), novoRemedio)

            setTituloModal('Remedio cadastrado')
            setMensagemModal('O remedio foi cadastrado com sucesso.')
            setExibirModal(true)

            setNomeRemedio('')
            setDataRemedio('')
            setHorarioRemedio('')
        } catch (erro) {
            setTituloModal('Erro ao cadastrar remedio')
            setMensagemModal(traduzirErroFirebase(erro))
            setExibirModal(true)
        }
    }

    const cadastrarLembrete = async (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault()

        if (!usuario) {
            setTituloModal('Erro')
            setMensagemModal('Usuario nao esta logado.')
            setExibirModal(true)
            return
        }

        if (!descricaoLembrete.trim()) {
            setTituloModal('Campo obrigatorio')
            setMensagemModal('Informe a descricao do lembrete.')
            setExibirModal(true)
            return
        }

        try {
            const novoLembrete: Lembrete = {
                usuarioId: usuario.uid,
                descricao: descricaoLembrete.trim(),
                criadoEm: serverTimestamp()
            }

            await addDoc(collection(banco, 'lembretes'), novoLembrete)

            setTituloModal('Lembrete cadastrado')
            setMensagemModal('O lembrete foi cadastrado com sucesso.')
            setExibirModal(true)

            setDescricaoLembrete('')
        } catch (erro) {
            setTituloModal('Erro ao cadastrar lembrete')
            setMensagemModal(traduzirErroFirebase(erro))
            setExibirModal(true)
        }
    }

    const fecharModal = () => {
        setExibirModal(false)
    }

    return (
        <main className={estilos.conteiner}>
            <section className={estilos.cabecalhoPagina}>
                <span className={estilos.selo}>Inicio</span>
                <h1 className={estilos.titulo}>Dashboard Cuidador</h1>
                <p className={estilos.descricao}>
                    Cadastre as informações mais importantes para o Idoso
                </p>
            </section>

            <section className={estilos.areaCadastros} aria-label="Cadastros rápidos">
            <form onSubmit={cadastrarRemedio}>
                <h1 className={estilos.titulo}>Cadastrar Remédio:</h1>

                <h1 className={estilos.titulo}>
                    Nome:
                    <input
                        type="text"
                        value={nomeRemedio}
                        onChange={(evento) => setNomeRemedio(evento.target.value)}
                    />
                </h1>

                <h1 className={estilos.titulo}>
                    Data:
                    <input
                        type="date"
                        value={dataRemedio}
                        onChange={(evento) => setDataRemedio(evento.target.value)}
                    />
                </h1>

                <h1 className={estilos.titulo}>
                    Horário:
                    <input
                        type="time"
                        value={horarioRemedio}
                        onChange={(evento) => setHorarioRemedio(evento.target.value)}
                    />
                </h1>

                <button type="submit">
                    Cadastrar
                </button>
            </form>

            <form onSubmit={cadastrarLembrete}>
                <h1 className={estilos.titulo}>
                    Cadastrar Lembrete:
                </h1>

                <h1 className={estilos.titulo}>
                    Descrição:
                    <input
                        type="text"
                        value={descricaoLembrete}
                        onChange={(evento) => setDescricaoLembrete(evento.target.value)}
                    />
                </h1>

                <button type="submit">
                    Enviar
                </button>
            </form>

            </section>
            <ModalMensagem
                exibir={exibirModal}
                ocultar={fecharModal}
                titulo={tituloModal}
                texto={mensagemModal}
            />
        </main>
    )
}
