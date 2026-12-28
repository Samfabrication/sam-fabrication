import React from 'react';
import { workPhotosData, WorkPhoto } from '../data/workPhotos';

interface WorkPhotoGalleryProps {
  serviceSlug?: string;
  heading: string;
  intro?: string;
  showServiceLinks?: boolean;
}

export const WorkPhotoGallery: React.FC<WorkPhotoGalleryProps> = ({
  serviceSlug,
  heading,
  intro,
  showServiceLinks = false,
}) => {
  const photos: WorkPhoto[] = serviceSlug
    ? workPhotosData.filter((p) => p.serviceSlug === serviceSlug)
    : workPhotosData;

  if (photos.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold font-serif-heading text-gray-950">{heading}</h2>
      {intro && <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">{intro}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {photos.map((photo) => (
          <figure
            key={photo.file}
            className="rounded-lg overflow-hidden border border-gray-200 bg-[#F8FAFC]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
              <picture>
                <source srcSet={`/images/work/${photo.file}.webp`} type="image/webp" />
                <img
                  src={`/images/work/${photo.file}.jpg`}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <figcaption className="p-3 space-y-1">
              <span className="block text-xs font-bold text-gray-950 font-serif-heading">
                {photo.title}
              </span>
              {showServiceLinks && (
                <a
                  href={`/services/${photo.serviceSlug}/`}
                  className="text-[11px] font-semibold text-[#B77C26] hover:text-[#8E5B1C]"
                >
                  {photo.serviceLabel} →
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};
