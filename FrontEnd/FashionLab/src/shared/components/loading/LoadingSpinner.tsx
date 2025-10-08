import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function LoadingSpinner() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'black', // Fondo mientras carga
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999
    }}>
      <DotLottieReact
        src="https://lottie.host/e00bbbfd-abca-442f-873c-0855719335fc/DEMkXRw92n.lottie"
        loop
        autoplay
        style={{ width: 300, height: 300 }}
      />
    </div>
  );
}
