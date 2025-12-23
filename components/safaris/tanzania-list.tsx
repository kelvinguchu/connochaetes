import { TourCard } from "./tour-card";

const tours = [
  {
    title: "3 Days Lake Manyara & Ngorongoro Safari",
    duration: "3 Days",
    image: "/images/elephants.jpg",
  },
  {
    title: "3 Days, 2 Nights Ngorongoro Crater Safari",
    duration: "3 Days",
    image: "/images/rhinos.jpg",
  },
  {
    title: "4 Days Serengeti & Ngorongoro Safari",
    duration: "4 Days",
    image: "/images/wildebeest.jpg",
  },
  {
    title: "5 Days Lake Manyara, Serengeti & Ngorongoro Safari",
    duration: "5 Days",
    image: "/images/lion-cubs.jpg",
  },
  {
    title: "6 Days Manyara, Serengeti, Ngorongoro & Tarangire Safari",
    duration: "6 Days",
    image: "/images/elephants-2.jpg",
  },
  {
    title: "9 Days Arusha, Manyara, Serengeti, Ngorongoro & Tarangire Safari",
    duration: "9 Days",
    image: "/images/savannah1.jpg",
  },
];

export function TanzaniaList() {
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
