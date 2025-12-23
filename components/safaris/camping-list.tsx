import { TourCard } from "./tour-card";

const tours = [
  {
    title: "12 Days, 11 Nights Kenya Budget Camping Safari Adventure",
    duration: "12 Days",
    image: "/images/camp.jpg",
  },
  {
    title: "3 Days, 2 Nights Amboseli National Park Budget Camping Safari",
    duration: "3 Days",
    image: "/images/camp1.jpg",
  },
  {
    title: "3 Days, 2 Nights Masai Mara Joining Budget Camping Safari",
    duration: "3 Days",
    image: "/images/camp2.jpg",
  },
  {
    title: "4 Days Masai Mara & Lake Nakuru Budget Camping Safari",
    duration: "4 Days",
    image: "/images/safari-car.jpg",
  },
  {
    title: "5 Days Amboseli, Tsavo West & East National Parks Budget Safari",
    duration: "5 Days",
    image: "/images/elephants3.jpg",
  },
  {
    title: "5 Days Masai Mara & Lake Nakuru Budget Camping Safari",
    duration: "5 Days",
    image: "/images/lion-cubs.jpg",
  },
  {
    title: "5 Days Masai Mara, Lake Nakuru & Naivasha Budget Safari",
    duration: "5 Days",
    image: "/images/birds.jpg",
  },
  {
    title: "6 Days Masai Mara & the Rift Valley Lakes Budget Camping Safari",
    duration: "6 Days",
    image: "/images/savannah3.jpg",
  },
  {
    title: "6 Days Masai Mara, Lake Nakuru & Amboseli Budget Group Safari",
    duration: "6 Days",
    image: "/images/zebras-hero.jpg",
  },
  {
    title: "6 Days Samburu, Lake Nakuru & Masai Mara Camping Safari",
    duration: "6 Days",
    image: "/images/camel.jpg",
  },
  {
    title: "7 Days Masai Mara, Lake Naivasha, Nakuru & Amboseli Camping",
    duration: "7 Days",
    image: "/images/impala1.jpg",
  },
];

export function CampingList() {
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
