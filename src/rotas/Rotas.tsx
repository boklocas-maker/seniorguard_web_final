import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Login } from '../paginas/Login'
import { Principal } from '../componentes/layout/Principal'
import { Home } from '../paginas/Home'
import { SobreProjeto } from '../paginas/SobreProjeto'
import { Cadastro } from '../paginas/Cadastro'
import { RotaProtegida } from '../componentes/RotaProtegida'

export function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path='/' element={ <Login /> } />
                <Route path="login" element={<Login />} />
                <Route path="cadastro" element={<Cadastro />} />

                <Route path='principal' element={ <RotaProtegida><Principal /></RotaProtegida> } >
                    <Route index element={ <Home /> } />
                    <Route path='sobre' element={ <SobreProjeto /> } />
                </Route>

                <Route path='*' element={ <Navigate to='/' replace /> } />
            </Routes>
        </BrowserRouter>
    )
}
