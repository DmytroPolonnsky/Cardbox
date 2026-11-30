import { RotatingLines } from 'react-loader-spinner';

export function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg">
      <RotatingLines
        visible={true}
        height="50"
        width="60"
        color="var(--color-muted)"
        strokeWidth="3"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
}
