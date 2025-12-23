import { TourCard } from "./tour-card";

const tours = [
  {
    title: "3 Days Amboseli National Park Lodge Safari",
    duration: "3 Days",
    image: "/images/elephants.jpg",
  },
  {
    title: "3 Days Masai Mara Safaris | Private Camping & Lodge",
    duration: "3 Days",
    image: "/images/lions1.jpg",
  },
  {
    title: "3 Days Samburu National Reserve Lodge Safari",
    duration: "3 Days",
    image: "/images/antelope.jpg",
  },
  {
    title: "4 Days Aberdares & Samburu Luxury Lodge Safari",
    duration: "4 Days",
    image: "/images/hotel1.jpg",
  },
  {
    title: "4 Days Masai Mara & Lake Nakuru Lodge Safari",
    duration: "4 Days",
    image: "/images/rhinos.jpg",
  },
  {
    title: "4 Days Masai Mara Game Reserve Luxury Lodge Safari Adventure",
    duration: "4 Days",
    image: "/images/lion.jpg",
  },
  {
    title: "4 Days Masai Mara Wildebeest Migration & Lake Nakuru Safari",
    duration: "4 Days",
    image: "/images/wildebeest.jpg",
  },
  {
    title: "5 Days Masai Mara, Lake Nakuru & Naivasha Lodge Safari",
    duration: "5 Days",
    image: "/images/birds.jpg",
  },
  {
    title: "5 Days Masai Mara, Lake Nakuru, Baringo & Bogoria Safari",
    duration: "5 Days",
    image: "/images/impala.jpg",
  },
  {
    title: "6 Days Amboseli, Lake Nakuru & Masai Mara Lodge Safari",
    duration: "6 Days",
    image: "/images/elephants-2.jpg",
  },
  {
    title: "7 Days Samburu, Aberdares, Nakuru & Masai Mara Lodge Safari",
    duration: "7 Days",
    image: "/images/savannah1.jpg",
  },
  {
    title: "8 Days Masai Mara, Nakuru, Amboseli & Tsavo West Lodge Safari",
    duration: "8 Days",
    image: "/images/zebras.jpg",
  },
];

export function KenyaLodgeList() {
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
