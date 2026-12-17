import React, { useState } from 'react';
import { Camera, Eye, Volume2 } from 'lucide-react';
import { useUdl } from '../context/UdlContext';

interface MediaBlockProps {
  src: string;
  alt: string;
  title: string;
  visualDescription: string;
  aspectClass?: string;
}

export const MediaBlock: React.FC<MediaBlockProps> = ({
  src,
  alt,
  title,
  visualDescription,
  aspectClass = 'aspect-video',
}) => {
  const [imgError, setImgError] = useState(false);
  const [showDesc, setShowDesc] = useState(false);
  const { speakText } = useUdl();

  return (
    <figure className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className={`relative w-full ${aspectClass} bg-[var(--bg-subtle)] overflow-hidden`}>
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--bg-subtle)] to-[var(--bg-surface)]">
            <Camera className="w-10 h-10 text-[var(--accent-primary)] mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold text-[var(--text-primary)]">{title}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-md">{alt}</p>
          </div>
        )}
      </div>

      <figcaption className="p-3 sm:p-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">{title}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDesc((prev) => !prev)}
              aria-expanded={showDesc}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:opacity-90"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showDesc ? 'Tutup Deskripsi' : 'Deskripsi Visual'}</span>
            </button>
            <button
              type="button"
              onClick={() => speakText(`Deskripsi Visual: ${title}`, visualDescription)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Baca Keras</span>
            </button>
          </div>
        </div>

        {showDesc && (
          <div className="mt-3 pt-3 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            <strong className="text-[var(--text-primary)]">Deskripsi Audio-Visual Lengkap: </strong>
            {visualDescription}
          </div>
        )}
      </figcaption>
    </figure>
  );
};
