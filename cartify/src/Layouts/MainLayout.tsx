import { Outlet } from 'react-router-dom'
import NavBar from '../components/Shared/NavBar'
import Footer from '../components/Shared/Footer'


export default function MainLayout() {
  return (
    <div className='storefront-layout d-flex flex-column flex-grow-1'>
      <NavBar />
      <div className='storefront-content flex-grow-1 w-100 mx-auto'>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
