

import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import { useAppSelector } from './hooks';
import type { JSX } from 'react';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';

function PrivateRoute({children}:{children: JSX.Element}) {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to='/login' replace/>
  }
  return children;
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        <Route
          path='/' element={<PrivateRoute><DashboardPage/></PrivateRoute>}
        />
        <Route path='*' element={<Navigate to='/' replace/>}/>
      </Routes>
    </Layout>
  )
}

export default App
