import { Footer } from "./Footer"
import { Header } from "./Header"


export const MainLayout = ({ children }) =>{

    return(
        <div className="main-wrapper">
            <Header />
            <main className="page-content">
                {children}
            </main>
            <Footer />
        </div>
    )
}