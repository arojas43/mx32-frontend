import { PropertyHomes } from '@/types/propertyhomes'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const PropertyCard: React.FC<{ item: PropertyHomes }> = ({ item }) => {
  // Asegúrate de que 'descriptionText' está desestructurada de 'item'
  const { name, location, rate, slug, images, descriptionText } = item 

  const mainImage = images[0]?.src;

  return (
    <div>
      {/* 1. Contenedor Principal: Usa 'h-full' o 'min-h-full' si las tarjetas están en una cuadrícula con 'items-stretch' */}
      <div className='relative rounded-3xl border border-dark/10 dark:border-white/10 group hover:shadow-3xl duration-300 dark:hover:shadow-white/20 h-full'> 
        <div className='overflow-hidden rounded-t-3xl'>
          <Link href={`/properties/${slug}`}>
            {mainImage && (
              <Image
                src={mainImage}
                alt={name}
                width={440}
                height={300}
                className='w-full rounded-t-3xl group-hover:brightness-50 group-hover:scale-125 transition duration-300'
                unoptimized={true}
              />
            )}
          </Link>
          <div className='absolute top-6 right-6 p-4 bg-white rounded-full hidden group-hover:block'>
            <Icon
              icon={'solar:arrow-right-linear'}
              width={24}
              height={24}
              className='text-black'
            />
          </div>
        </div>
        <div className='p-6'>
          <div className='flex flex-col mobile:flex-row gap-5 mobile:gap-0 justify-between mb-6'>
            <div>
              <Link href={`/properties/${slug}`}>
                <h3 className='text-xl font-medium text-black dark:text-white duration-300 group-hover:text-primary'>
                  {name}
                </h3>
              </Link>
            </div>
            <div>
              <button className='text-base font-normal text-primary px-5 py-2 rounded-full bg-primary/10'>
                🌿{rate}
              </button>
            </div>
          </div>
          <div className='flex'>


            <div className='flex flex-col'> 
              <p className='text-sm font-normal text-black/70 dark:text-white/70'>
                {descriptionText} 
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard