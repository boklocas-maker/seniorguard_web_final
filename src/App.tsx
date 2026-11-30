import { Rotas } from './rotas/Rotas'
import { AutenticacaoProvider } from './contextos/AutenticacaoProvider'

function App() {
  return (
    <AutenticacaoProvider>
      <Rotas />
    </AutenticacaoProvider>
  )
}

export default App
