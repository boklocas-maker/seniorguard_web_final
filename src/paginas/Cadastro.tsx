import estilos from './Cadastro.module.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImEnter } from 'react-icons/im'
import { FaUserPlus } from 'react-icons/fa'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAutenticacao } from '../hooks/useAutenticacao'

const cadastroSchema = z.object({
    nome: z.string()
        .trim()
        .min(3, { message: 'Informe seu nome completo.' }),
    email: z.email({ message: 'Informe um e-mail valido.' }),
    senha: z.string()
        .min(6, { message: 'A senha deve ter pelo menos 6 caracteres.' }),
    confirmarSenha: z.string()
        .min(6, { message: 'Confirme sua senha.' })
}).refine((data) => data.senha === data.confirmarSenha, {
    message: 'As senhas nao coincidem.',
    path: ['confirmarSenha']
})

type CadastroFormulario = z.infer<typeof cadastroSchema>

export function Cadastro() {

    const { cadastrar } = useAutenticacao()
    const [exibirModal, setExibirModal] = useState(false)
    const [mensagemModal, setMensagemModal] = useState('')

    const navegacao = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<CadastroFormulario>({
        resolver: zodResolver(cadastroSchema)
    })

    const cadastrarUsuario = async (data: CadastroFormulario) => {
        try {
            await cadastrar(data.nome, data.email, data.senha)

            // O Firebase ja deixa o usuario logado apos o cadastro
            navegacao('/principal')
        } catch (erro) {
            setMensagemModal(erro instanceof Error ? erro.message : 'Nao foi possivel criar a conta.')
            setExibirModal(true)
        }
    }

    const fecharModal = () => {
        setExibirModal(false)
    }

    const voltarLogin = () => {
        navegacao('/login')
    }

    return (
        <div className={estilos.conteiner}>
            <section className={estilos.painel}>
                <h1 className={estilos.titulo}>SeniorGuard</h1>

                <p className={estilos.texto}>
                    Crie sua conta para acessar a area de cuidadores.
                </p>

                <form
                    className={estilos.formulario}
                    onSubmit={handleSubmit(cadastrarUsuario)}
                >
                    <input
                        {...register('nome')}
                        className={estilos.campo}
                        placeholder='Nome completo'
                    />

                    {errors.nome && (
                        <p className={estilos.mensagem}>
                            {errors.nome.message}
                        </p>
                    )}

                    <input
                        {...register('email')}
                        className={estilos.campo}
                        placeholder='E-mail'
                    />

                    {errors.email && (
                        <p className={estilos.mensagem}>
                            {errors.email.message}
                        </p>
                    )}

                    <input
                        {...register('senha')}
                        className={estilos.campo}
                        placeholder='Senha'
                        type='password'
                    />

                    {errors.senha && (
                        <p className={estilos.mensagem}>
                            {errors.senha.message}
                        </p>
                    )}

                    <input
                        {...register('confirmarSenha')}
                        className={estilos.campo}
                        placeholder='Confirmar senha'
                        type='password'
                    />

                    {errors.confirmarSenha && (
                        <p className={estilos.mensagem}>
                            {errors.confirmarSenha.message}
                        </p>
                    )}

                    <button
                        className={estilos.botao}
                        type='submit'
                        disabled={isSubmitting}
                    >
                        <FaUserPlus className={estilos.icone} />
                        {isSubmitting ? 'Criando conta...' : 'Criar conta'}
                    </button>
                </form>

                <button
                    className={estilos.novoUsuario}
                    onClick={voltarLogin}
                    type='button'
                >
                    <ImEnter className={estilos.icone} />
                    Voltar para login
                </button>
            </section>

            <ModalMensagem
                exibir={exibirModal}
                ocultar={fecharModal}
                titulo='Erro ao cadastrar'
                texto={mensagemModal}
            />
        </div>
    )
}
