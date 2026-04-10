import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './layouts/DashboardLayout'
import { MembersPage } from './pages/Members'
import { AppointmentsPage } from './pages/Appointments'
import { OrdersPage } from './pages/Orders'
import { EmployeesPage } from './pages/Employees'
import { StatisticsPage } from './pages/Statistics'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/statistics" replace />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="statistics" element={<StatisticsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/statistics" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
