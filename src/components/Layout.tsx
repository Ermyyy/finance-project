import type { ReactNode } from "react"

type Props = {
    children: ReactNode;
}

const Layout = ({children} : Props) => {
  return (
    <div className="app-root">
        <header className="app-header">
            <div className="logo">
                <span className="logo-main">Easy</span>
                <span className="logo-sub">Finance</span>
            </div>
            <div className="header-right">
                
            </div>
        </header>
        <main>{children}</main>
    </div>
  )
}

export default Layout
