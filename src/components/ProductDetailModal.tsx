import type { Producto } from '../types';

interface ProductDetailModalProps {
  product: Producto;
  quantity: number;
  onUpdateQuantity: (id: number, delta: number) => void;
  onClose: () => void;
}

export const ProductDetailModal = ({ product, quantity, onUpdateQuantity, onClose }: ProductDetailModalProps) => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
      <div style={{ backgroundColor: 'var(--color-crema)', padding: '20px', borderRadius: '20px', width: '90%', maxWidth: '400px', color: 'var(--color-mocha)' }}>
        {/* Usando product.img ahora */}
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
          <img src={product.img} alt={product.nombre} style={{ width: '100px', height: '100px', borderRadius: '10px', objectFit: 'cover' }} />
          <div>
            <h2 style={{ margin: '0 0 5px 0' }}>{product.nombre}</h2>
            <p style={{ margin: 0, fontWeight: 'bold' }}>${product.precio}</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
          <button onClick={() => onUpdateQuantity(product.id, -1)} style={{ padding: '10px 20px', borderRadius: '50%' }}>-</button>
          <span>{quantity}</span>
          <button onClick={() => onUpdateQuantity(product.id, 1)} style={{ padding: '10px 20px', borderRadius: '50%' }}>+</button>
        </div>
        
        <button onClick={onClose} style={{ width: '100%', padding: '15px', borderRadius: '8px', background: 'var(--color-pink)', color: 'white', border: 'none' }}>Cerrar</button>
      </div>
    </div>
  );
};