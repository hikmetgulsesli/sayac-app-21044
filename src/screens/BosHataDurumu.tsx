import { AlertCircle, RefreshCw } from 'lucide-react';

interface BosHataDurumuProps {
  tur: 'bos' | 'hata';
  mesaj?: string;
  onYenidenDene?: () => void;
}

export default function BosHataDurumu({ tur, mesaj, onYenidenDene }: BosHataDurumuProps) {
  const isBos = tur === 'bos';

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
        isBos ? 'bg-[#e0e3e5]' : 'bg-[#ffdad6]'
      }`}>
        {isBos ? (
          <span className="text-3xl">📭</span>
        ) : (
          <AlertCircle size={32} className="text-[#ba1a1a]" />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-[#191c1e]">
          {isBos ? 'Henüz veri yok' : 'Bir hata oluştu'}
        </h3>
        <p className="text-sm text-[#757684] max-w-xs">
          {mesaj || (isBos
            ? 'Henüz sayaç verisi bulunmuyor. İlk sayınızı ekleyin!'
            : 'Bir sorun oluştu. Lütfen tekrar deneyin.')}
        </p>
      </div>
      {onYenidenDene && (
        <button
          onClick={onYenidenDene}
          className="mt-2 flex items-center gap-2 px-5 py-2.5 bg-[#00288e] text-white rounded-full text-sm font-medium hover:bg-[#0036a8] active:scale-95 transition-all"
        >
          <RefreshCw size={16} />
          <span>Yeniden Dene</span>
        </button>
      )}
    </div>
  );
}
