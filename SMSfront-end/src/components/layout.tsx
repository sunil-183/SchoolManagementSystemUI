import Header from "./header";
import Sidebar from "./siebar";
import Footer from "./footer";

interface Props {
    children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
    return (
        <div className="d-flex flex-column vh-100">

            <Header />

            <div className="d-flex flex-grow-1">

                <Sidebar />

                <main className="flex-grow-1 p-4 bg-light">
                    {children}
                </main>

            </div>

            <Footer />

        </div>
    );
};

export default Layout;