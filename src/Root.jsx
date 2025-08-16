import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Admin from './pages/admin/Admin'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Products from './pages/products/Products'
import Register from './pages/register/Register'
import Notfound from './pages/Notfound'
import Biz from './pages/biz/Biz'
import Profil from './pages/profil/Profil'
import Savat from './pages/savat/Savat'
import Qidirish from './pages/qidirish/Qidirish'
import Like from './pages/like/Like'
import Support from './pages/support/Support'
import Men from './pages/men/Men'
import Card from './pages/card/Card'
Card


function Root() {
    return (
        <div>

            <BrowserRouter>
                <Routes >
                    <Route path='/' element={<Home></Home>}></Route>
                    <Route path='/biz' element={<Biz></Biz>}></Route>
                    <Route path='/profil' element={<Profil></Profil>}></Route>
                    <Route path='/qidirish' element={<Qidirish></Qidirish>}></Route>
                    <Route path='/savat' element={<Savat></Savat>}></Route>
                    <Route path='/like' element={<Like></Like>}></Route>
                    <Route path='/support' element={<Support></Support>}></Route>
                    <Route path='/register' element={<Register></Register>}></Route>
                    <Route path='/login' element={<Login></Login>}></Route>
                    <Route path='/products' element={<Products></Products>}></Route>
                    <Route path='/men' element={<Men></Men>}></Route>
                    <Route path='/card' element={<Card></Card>}></Route>
                    <Route path='*' element={<Notfound />}></Route>
                </Routes>
            </BrowserRouter>

        </div >
    )
}

export default Root
