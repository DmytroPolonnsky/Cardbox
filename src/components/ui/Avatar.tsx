interface AvatarProps {
  src: string | null;
  name: string;
  size?: 'sm' | 'lg';
  className?: string;
}

const SIZES = {
  sm: 'h-8 w-8 text-sm sm:h-9 sm:w-9',
  lg: 'h-24 w-24 text-3xl',
};

export const Avatar = ({ src, name, size = 'sm', className = '' }: AvatarProps) => {
  const initial = name.trim().charAt(0).toUpperCase() || '?';

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border
        bg-primary-soft font-semibold text-primary ${SIZES[size]} ${className}`}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
      ) : (
        <span aria-hidden="true">{initial}</span>
      )}
    </span>
  );
};
