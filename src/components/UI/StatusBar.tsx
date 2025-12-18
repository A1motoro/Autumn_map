import { useUIStore } from '../../stores/uiStore';

export default function StatusBar() {
  const { statusText } = useUIStore();

  if (!statusText) return null;

  return (
    <div 
      id="status-bar"
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1001] bg-white/92 backdrop-blur-md px-5 py-2 rounded-full shadow-md text-sm border border-black/10"
    >
      {statusText}
    </div>
  );
}
