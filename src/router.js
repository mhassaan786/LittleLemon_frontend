
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// pages
import App from './App'
import ReservationTable from './Pages/Reservation'
import Order from "./Pages/orderOnline";

export default function RouterGo() {

    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/reserveTable" element={<ReservationTable />} />
                <Route path="/order" element={<Order />} />
            </Routes>
        </Router>
    )
}