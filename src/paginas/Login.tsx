import estilos from './Login.module.css'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ImEnter } from 'react-icons/im'
import { FaUserPlus } from 'react-icons/fa'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAutenticacao } from '../hooks/useAutenticacao'

const loginSchema = z.object({
    email: z.email({ message: 'Informe um e-mail valido.' }),
    senha: z.string()
        .min(6, { message: 'Informe uma senha com pelo menos 6 caracteres.' })
})

type LoginFormulario = z.infer<typeof loginSchema>

export function Login() {

    const { usuario, entrar } = useAutenticacao()
    const [exibirModal, setExibirModal] = useState(false)
    const [mensagemModal, setMensagemModal] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<LoginFormulario>({
        resolver: zodResolver(loginSchema)
    })

    const navegacao = useNavigate()

    const autenticarUsuario = async (data: LoginFormulario) => {
        try {
            await entrar(data.email, data.senha)
            navegacao('/principal')
        } catch (erro) {
            setMensagemModal(erro instanceof Error ? erro.message : 'Nao foi possivel entrar.')
            setExibirModal(true)
        }
    }

    const fecharModal = () => {
        setExibirModal(false)
    }

    const novoUsuario = () => {
        navegacao('/cadastro')
    }

    // Se o cuidador ja estiver logado, vai direto para a area principal
    if (usuario) {
        return <Navigate to='/principal' replace />
    }

    return (
        <div className={estilos.conteiner}>
            <section className={estilos.painel}>
                <h1 className={estilos.titulo}>SeniorGuard</h1>

                <p className={estilos.texto}>
                    Area de cuidadores para acompanhar o prototipo.
                </p>

                <form
                    className={estilos.formulario}
                    onSubmit={handleSubmit(autenticarUsuario)}
                >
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

                    <button
                        className={estilos.botao}
                        type='submit'
                        disabled={isSubmitting}
                    >
                        <ImEnter className={estilos.icone} />
                        {isSubmitting ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <button
                    className={estilos.novoUsuario}
                    onClick={novoUsuario}
                    type='button'
                >
                    <FaUserPlus className={estilos.icone} />
                    Criar conta
                </button>
            </section>

            <ModalMensagem
                exibir={exibirModal}
                ocultar={fecharModal}
                titulo='Erro ao entrar'
                texto={mensagemModal}
            />
        </div>
    )
}
