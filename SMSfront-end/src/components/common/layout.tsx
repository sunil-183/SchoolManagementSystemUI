import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";


function Layout() {
    return (
        <>
            <Header />
            <div className="container mt-4 mb-5">
                <Outlet />
            </div>
            <Footer />
        </>
    )
}

export default Layout;