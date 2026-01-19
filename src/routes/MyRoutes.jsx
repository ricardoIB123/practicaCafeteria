import {Routes, Route} from 'react-router-dom'
import { MainLayout } from '../Layouts/MainLayout'
import { HomeInicio } from '../pages/Home/HomeInicio'

export const MyRoutes = () => {
    return(
        <Routes>
            <Route path='/' element={<MainLayout/>} >
                <Route index element={<HomeInicio/>} />
            </Route>
        </Routes>
    )
}