import { Outlet, useLocation } from "react-router";
import  Header  from '@/widgets/Header'
import Footer from "@/widgets/Footer";
import Container from '@/shared/ui/Container';
import { ROUTES } from '@/shared/config/routes';

const getContainerSize = (pathname) => {
    if (pathname.startsWith(`${ROUTES.CATALOG}/`)) return 'page';
    if (pathname.startsWith(ROUTES.CATALOG)) return 'wide';
    if (pathname.startsWith(ROUTES.CART)) return 'page';

    return 'default';
}

const BaseLayout = () => {
    const { pathname } = useLocation();

    return (
        <>
            <Header />
                <Container size={getContainerSize(pathname)}>
                    <Outlet />
                </Container>
            <Footer />
        </>
    )
}

export default BaseLayout