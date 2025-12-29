import Feature from "./Feature"
import { MapPin, DollarSign, Leaf, Calendar} from 'lucide-react';

const Booking = () => {
    return (
        <div className="relative z-10 bg-[#3b82f6]/90 backdrop-blur-md py-6">
          <div className="container mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 px-6">
            <Feature icon={<MapPin size={28}/>} text="50+ Destinations" />
            <Feature icon={<DollarSign size={28}/>} text="Best Price Guarantee" />
            <Feature icon={<Leaf size={28}/>} text="Eco Friendly Tourism" />
            <Feature icon={<Calendar size={28}/>} text="Super Fast Booking" />
          </div>
        </div>
    )
}

export default Booking