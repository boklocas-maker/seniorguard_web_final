import { FirebaseError } from 'firebase/app'

const mensagemPadrao = 'Ocorreu um erro inesperado. Tente novamente.'

// Códigos de erro do Firebase Authentication e do Cloud Firestore
const mensagensErro: Record<string, string> = {
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'Não existe conta com este e-mail.',
    'auth/invalid-email': 'O e-mail informado é inválido.',
    'auth/email-already-in-use': 'Este e-mail já possui uma conta.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/user-disabled': 'Esta conta foi desativada.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
    'auth/network-request-failed': 'Falha de conexão. Verifique sua internet.',
    'auth/operation-not-allowed': 'Login por e-mail e senha não está habilitado no Firebase.',
    'auth/invalid-api-key': 'Chave do Firebase inválida. Verifique o arquivo .env.',
    'permission-denied': 'Você não tem permissão para realizar esta ação.',
    'unavailable': 'Serviço indisponível no momento. Verifique sua internet.',
    'unauthenticated': 'Sua sessão expirou. Faça login novamente.'
}

// Converte qualquer erro em uma mensagem amigável para o usuário
export function traduzirErroFirebase(erro: unknown): string {

    if (erro instanceof FirebaseError) {
        console.error(`[Firebase] ${erro.code}: ${erro.message}`)
        return mensagensErro[erro.code] ?? mensagemPadrao
    }

    console.error(erro)
    return mensagemPadrao
}
