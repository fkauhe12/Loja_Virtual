import { Routes, Route, Link } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import Cart from './pages/Cart'
import { Policies, About, Contact, FAQ } from './pages/Info'
import Admin from './pages/Admin'

export default function App() {
  return <Routes>
    <Route path="/admin" element={<Admin/>}/>
    <Route element={<SiteLayout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="/colecao" element={<Collection/>}/>
      <Route path="/produto/:id" element={<Product/>}/>
      <Route path="/sacola" element={<Cart/>}/>
      <Route path="/politicas" element={<Policies/>}/>
      <Route path="/sobre" element={<About/>}/>
      <Route path="/contato" element={<Contact/>}/>
      <Route path="/faq" element={<FAQ/>}/>
      <Route path="*" element={<div className="empty-state page-shell"><h1>Página não encontrada</h1><Link to="/" className="text-link">Voltar ao início</Link></div>}/>
    </Route>
  </Routes>
}
