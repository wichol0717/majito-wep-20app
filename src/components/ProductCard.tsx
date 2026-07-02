import type { Producto } from '../types';

interface ProductCardProps {
  item: Producto;
  quantity: number;
  onUpdateQuantity: (id: number, delta: number) => void;
  onGift: (item: Producto) => void;
  onView: (item: Producto) => void;
}

export const ProductCard = ({ item, quantity, onUpdateQuantity, onGift, onView }: ProductCardProps) => {
  return (
    <div style={{ position: 'relative', width: '42%', aspectRatio: '3/6', border: '1.5px solid var(--color-pink)', borderRadius: '30px', backgroundColor: 'var(--color-sunset)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <button onClick={() => onGift(item)} style={{ position: 'absolute', top: '10px', left: '10px', background: 'none', border: 'none', cursor: 'pointer', zIndex: 10 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-pink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M7 8v10a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V8"></path><path d="M12 8v12"></path><path d="M16 4h-4a2 2 0 0 0-2 2v2"></path><path d="M8 4h4a2 2 0 0 1 2 2v2"></path></svg>
      </button>
      <div style={{ flex: '2', padding: '8px', display: 'flex' }}>
        <div style={{ width: '100%', height: '100%', border: '1px solid var(--color-pink)', borderRadius: '22px', overflow: 'hidden' }}>
          <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={item.nombre} />
        </div>
      </div>
      <div style={{ padding: '8px', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-mocha)', margin: '0', fontSize: '14px', fontWeight: 'bold' }}>{item.nombre}</p>
      </div>
      <div style={{ paddingBottom: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => onUpdateQuantity(item.id, -1)} style={{ backgroundColor: 'var(--color-crema)', border: 'none', color: 'var(--color-mocha)', borderRadius: '5px', width: '25px', height: '25px', cursor: 'pointer' }}>-</button>
          <span style={{ color: 'var(--color-mocha)', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{quantity}</span>
          <button onClick={() => onUpdateQuantity(item.id, 1)} style={{ backgroundColor: 'var(--color-crema)', border: 'none', color: 'var(--color-mocha)', borderRadius: '5px', width: '25px', height: '25px', cursor: 'pointer' }}>+</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', marginTop: '5px' }}>
          <button onClick={() => onView(item)} style={{ backgroundColor: 'var(--color-pink)', color: 'var(--color-crema)', border: 'none', borderRadius: '8px', padding: '4px 20px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}>Ver</button>
        </div>
      </div>
    </div>
  );
};