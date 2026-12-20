import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import CartDrawer from '../components/CartDrawer'
export default function SiteLayout() {
  return <><Header/><main id="main-content"><Outlet/></main><Footer/><WhatsAppButton/><CartDrawer/></>
}
