import type { ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks";
import { logout } from "../store-slices/authSlice";

type Props = {
    children: ReactNode;
}

const Layout = ({children} : Props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {isAuthenticated, username} = useAppSelector((s) => s.auth)

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login')
  }

  const onLogoClick = () => {
    if (isAuthenticated) {
      navigate('/')
    } else {
      navigate('/login')
    }
  }

  const isLoginPage = location.pathname === 'login'

  return (
    <div className="app-root">
        <header className="app-header">
            <div className="logo" onClick={onLogoClick}>
                <span className="logo-main">Easy</span>
                <span className="logo-sub">Finance</span>
            </div>
            <div className="header-right">
                {isAuthenticated && (
                  <>
                    <span className="header-username">
                      {username ? `@${username}` : ''}
                    </span>
                    <button className="btn btn-outline" onClick={handleLogout}>
                      Выйти
                    </button>
                  </>
                )}
                {!isAuthenticated && !isLoginPage && (
                  <button className="btn btn-outline" onClick={() => navigate('/login')}>
                    Войти
                  </button>
                )}
            </div>
        </header>
        <main>{children}</main>
    </div>
  )
}

export default Layout
