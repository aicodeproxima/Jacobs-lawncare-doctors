import React from 'react';

interface MascotProps {
  className?: string;
  variant?: 'standing' | 'mowing' | 'trimming' | 'raking' | 'shoveling' | 'waving' | 'hardscaping' | 'landscaping' | 'lawncare';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  sm: 'w-28 h-28',
  md: 'w-44 h-44',
  lg: 'w-56 h-56',
  xl: 'w-52 h-52',
};

const imageMap: Record<string, string> = {
  standing:    '/images/mascot-mowing.png',
  mowing:      '/images/mascot-mowing.png',
  trimming:    '/images/mascot-landscaping.png',
  landscaping: '/images/mascot-landscaping.png',
  hardscaping: '/images/mascot-hardscaping.png',
  raking:      '/images/mascot-raking.png',
  shoveling:   '/images/mascot-shoveling.png',
  waving:      '/images/mascot-waving.png',
  lawncare:    '/images/mascot-waving.png',
};

const altMap: Record<string, string> = {
  standing:    'Lawn care mascot',
  mowing:      'Cartoon mascot pushing a lawn mower',
  trimming:    'Cartoon mascot planting flowers',
  landscaping: 'Cartoon mascot planting flowers',
  hardscaping: 'Cartoon mascot laying pavers',
  raking:      'Cartoon mascot raking autumn leaves',
  shoveling:   'Cartoon mascot shoveling snow',
  waving:      'Cartoon mascot spraying lawn',
  lawncare:    'Cartoon mascot spraying lawn',
};

const Mascot: React.FC<MascotProps> = ({
  className = '',
  variant = 'standing',
  size = 'md',
}) => {
  return (
    <div
      className={`${sizeMap[size]} ${className} flex items-center justify-center`}
      role="img"
      aria-label={altMap[variant] || 'Lawn care mascot character'}
    >
      <img
        src={imageMap[variant] || imageMap.standing}
        alt={altMap[variant] || 'Lawn care mascot'}
        className="w-full h-full object-contain"
        loading="lazy"
      />
    </div>
  );
};

export default Mascot;
