'use client';

import { School, Calendar, Clock, Image as ImageIcon } from 'lucide-react';
import { BarberCourse } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { LoadingList } from '@/components/common/LoadingList';
import Image from 'next/image';
import { buildImageUrl } from '@/lib/api/endpoints';
import { formatBarberDate } from '@/lib/utils/barberUtils';

interface BarberCoursesListProps {
  courses: BarberCourse[];
  isLoading: boolean;
  maxItems?: number;
}

export function BarberCoursesList({ courses, isLoading, maxItems }: BarberCoursesListProps) {
  if (isLoading) {
    return <LoadingList count={2} itemHeight={200} className="p-4" />;
  }

  if (courses.length === 0) {
    return null;
  }

  const displayCourses = maxItems ? courses.slice(0, maxItems) : courses;

  return (
    <div>
      <h2 className="text-xl font-bold text-text-primary mb-3">Estudios y Cursos</h2>
      <div className="space-y-3">
        {displayCourses.map((course) => (
          <AppCard key={course.id} padding="p-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary-gold/20 flex items-center justify-center flex-shrink-0">
                  <School className="w-6 h-6 text-primary-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-text-primary mb-1">
                    {course.title}
                  </h3>
                  {course.institution && (
                    <p className="text-sm font-medium text-primary-gold">
                      {course.institution}
                    </p>
                  )}
                </div>
              </div>

              {course.description && (
                <p className="text-sm text-text-secondary">
                  {course.description}
                </p>
              )}

              {/* Course Info Chips */}
              <div className="flex flex-wrap gap-2">
                {course.completedAt && (
                  <div className="px-3 py-1.5 bg-primary-gold/10 rounded-full border border-primary-gold/30 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary-gold" />
                    <span className="text-xs text-text-primary">
                      {formatBarberDate(course.completedAt)}
                    </span>
                  </div>
                )}
                {course.duration && (
                  <div className="px-3 py-1.5 bg-primary-gold/10 rounded-full border border-primary-gold/30 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary-gold" />
                    <span className="text-xs text-text-primary">{course.duration}</span>
                  </div>
                )}
                {course.media.length > 0 && (
                  <div className="px-3 py-1.5 bg-primary-gold/10 rounded-full border border-primary-gold/30 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-primary-gold" />
                    <span className="text-xs text-text-primary">
                      {course.media.length} {course.media.length === 1 ? 'imagen' : 'imágenes'}
                    </span>
                  </div>
                )}
              </div>

              {/* Course Media Preview */}
              {course.media.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {course.media.map((media) => {
                    const imageUrl = media.thumbnail || media.url;
                    const fullUrl = buildImageUrl(imageUrl);

                    return (
                      <div
                        key={media.id}
                        className="w-20 h-20 rounded-lg overflow-hidden border-2 border-primary-gold/30 flex-shrink-0"
                      >
                        {fullUrl && (
                          <Image
                            src={fullUrl}
                            alt={media.caption || 'Course media'}
                            width={80}
                            height={80}
                            className="object-cover w-full h-full"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </AppCard>
        ))}
      </div>
    </div>
  );
}



