import { Clock, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

interface TourCardProps {
  readonly title: string;
  readonly duration: string;
  readonly image: string;
  readonly description?: string;
}

export function TourCard({
  title,
  duration,
  image,
  description,
}: TourCardProps) {
  return (
    <div className='group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
      {/* Image Section */}
      <div className='relative h-64 overflow-hidden'>
        <Image
          src={image}
          alt={title}
          fill
          className='object-cover transition-transform duration-700 group-hover:scale-110'
        />
        <div className='absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60' />

        <div className='absolute top-4 left-4'>
          <Badge
            variant='secondary'
            className='bg-white/90 backdrop-blur-md text-gray-900 font-medium px-3 py-1 shadow-sm'>
            <Clock className='w-3.5 h-3.5 mr-1.5 text-safari-green' />
            {duration}
          </Badge>
        </div>
      </div>

      {/* Content Section */}
      <div className='flex flex-col grow p-6'>
        <div className='mb-4'>
          <div className='flex items-center gap-1 text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider'>
            <MapPin className='w-3.5 h-3.5' />
            Safari Tour
          </div>
          <h3 className='text-xl font-bold text-gray-900 leading-tight group-hover:text-safari-green transition-colors'>
            {title}
          </h3>
        </div>

        {description && (
          <p className='text-gray-600 text-sm line-clamp-3 mb-6 grow'>
            {description}
          </p>
        )}

        {!description && <div className='grow' />}

        <div className='pt-4 mt-auto border-t border-gray-100'>
          <Button
            asChild
            className='w-full bg-safari-green hover:bg-safari-green/90 transition-all'
            size='lg'>
            <Link href='/book'>
              Book This Safari
              <ArrowRight className='w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform' />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
