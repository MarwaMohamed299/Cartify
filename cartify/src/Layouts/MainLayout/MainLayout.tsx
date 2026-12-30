import { Outlet } from 'react-router-dom'
import NavBar from '../../components/Shared/NavBar'
import Footer from '../../components/Shared/Footer'

export default function MainLayout() {
  return (
    <div className='d-flex flex-column flex-grow-1'>
      <NavBar />
      <div className='flex-grow-1'>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
