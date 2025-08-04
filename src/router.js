
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// pages
import App from './App'
import ReservationTable from './Pages/Reservation'
import Order from "./Pages/orderOnline";
import ConfirmOrder from './Pages/confirmOrder'; 
import Auth from './Pages/auth';

export default function RouterGo() {

    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/reserveTable" element={<ReservationTable />} />
                <Route path="/order" element={<Order />} />
                <Route path='/confirmorder' element={<ConfirmOrder />}/>
                <Route path='/login' element={<Auth />}/>
                <Route path='/register' element={<Auth />}/>
            </Routes>
        </Router>
    )
}