import { TourCard } from "./tour-card";

const tours = [
  {
    title: "Cultural Tour at Bomas of Kenya",
    duration: "1 Day",
    image: "/images/safari-car.jpg",
  },
  {
    title: "David Sheldrick Elephant Orphanage & Giraffe Center",
    duration: "1 Day",
    image: "/images/giraffe.jpg",
  },
  {
    title: "Hells Gate & Lake Naivasha Day Tour",
    duration: "1 Day",
    image: "/images/birds.jpg",
  },
  {
    title: "Kiambethu Tea Farm Day Trip from Nairobi",
    duration: "1 Day",
    image: "/images/savannah.jpg",
  },
  {
    title: "Lake Nakuru National Park Day Tour",
    duration: "1 Day",
    image: "/images/rhinos.jpg",
  },
  {
    title: "Mt Longonot Hiking Day Tour",
    duration: "1 Day",
    image: "/images/mt.kenya.jpg",
  },
  {
    title: "Nairobi National Park Half-Day Tour",
    duration: "Half Day",
    image: "/images/lion.jpg",
  },
  {
    title: "Ol Pejeta Conservancy & Chimpanzee Sanctuary Full Day Tour",
    duration: "1 Day",
    image: "/images/elephant-rhino-sunset.jpg",
  },
];

export function DayTripsList() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {tours.map((tour) => (
        <TourCard
          key={tour.title}
          title={tour.title}
          duration={tour.duration}
          image={tour.image}
        />
      ))}
    </div>
  );
}
