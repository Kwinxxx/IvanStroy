import { Outlet } from "react-router";
import  Header  from '@/widgets/Header'
import Footer from "@/widgets/Footer";
import Container from '@/shared/ui/Container';

const BaseLayout = () => {
    return (
        <>
            <Header />
                <Container>
                    <Outlet />
                </Container>
            <Footer />
        </>
    )
}

export default BaseLayout