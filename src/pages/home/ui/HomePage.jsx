import 'swiper/css';
import 'swiper/css/pagination';
import styles from './HomePage.module.css';
import Hero from "../../../widgets/Hero";
import Delivery from "../../../widgets/Delivery";
import Certificates from "../../../widgets/Certificates";
import Addresses from "../../../widgets/Adresses";



const HomePage = () => {
    return (
        <>
            <Hero />
            <Delivery />
            <Certificates />
            <Addresses />
        </>
    )
}

export default HomePage