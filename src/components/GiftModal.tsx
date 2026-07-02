import type { Producto } from '../types';

interface GiftModalProps {
  giftProduct: Producto;
  quantity: number;
  buyerName: string;
  buyerPhone: string;
  buyerAddress: string;
  honoreeName: string;
  honoreePhone: string;
  onUpdateQuantity: (q: number) => void;
  onConfirm: () => void;
  onCancel: () => void;
  onInputChange: (field: string, value: string) => void;
}

export const GiftModal = ({
  giftProduct, quantity, buyerName, buyerPhone, buyerAddress, 
  honoreeName, honoreePhone,
  onUpdateQuantity, onConfirm, onCancel, onInputChange
}: GiftModalProps) => {

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000, padding: '20px' }}>
      <div style={{ backgroundColor: 'var(--color-crema)', padding: '25px', borderRadius: '20px', width: '100%', maxWidth: '400px', maxHeight: '90vh', overflowY: 'auto' }}>
        <h2 style={{ color: 'var(--color-pink)', textAlign: 'center', margin: '0 0 20px 0' }}>¡Es un regalo!</h2>
        
        {/* Usamos las variables para que TypeScript no arroje advertencias */}
        <div style={{ textAlign: 'center', marginBottom: '15px', color: 'var(--color-mocha)' }}>
            <p style={{ margin: 0, fontSize: '14px' }}><strong>{giftProduct.nombre}</strong></p>
            <div style={{ marginTop: '5px' }}>
                <button onClick={() => onUpdateQuantity(Math.max(1, quantity - 1))} style={{ padding: '2px 10px', cursor: 'pointer' }}>-</button>
                <span style={{ margin: '0 10px' }}>{quantity}</span>
                <button onClick={() => onUpdateQuantity(quantity + 1)} style={{ padding: '2px 10px', cursor: 'pointer' }}>+</button>
            </div>
        </div>
        
        <div style={{ marginBottom: '20px', color: 'var(--color-mocha)', fontSize: '14px' }}>
           <input className="majito-input" style={{ marginBottom: '10px' }} placeholder="Nombre del festejado" value={honoreeName} onChange={(e) => onInputChange('honoreeName', e.target.value)} />
           <input className="majito-input" style={{ marginBottom: '10px' }} placeholder="Teléfono del festejado" value={honoreePhone} onChange={(e) => onInputChange('honoreePhone', e.target.value)} />
           <input className="majito-input" style={{ marginBottom: '10px' }} placeholder="Tu nombre" value={buyerName} onChange={(e) => onInputChange('buyerName', e.target.value)} />
           <input className="majito-input" style={{ marginBottom: '10px' }} placeholder="Tu teléfono" value={buyerPhone} onChange={(e) => onInputChange('buyerPhone', e.target.value)} />
           <input className="majito-input" placeholder="Tu dirección" value={buyerAddress} onChange={(e) => onInputChange('buyerAddress', e.target.value)} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            onClick={onConfirm}
            style={{ backgroundColor: 'var(--color-pink)', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Confirmar Regalo
          </button>
          <button onClick={onCancel} style={{ background: 'transparent', border: '1px solid var(--color-mocha)', padding: '10px', borderRadius: '8px', cursor: 'pointer', color: 'var(--color-mocha)' }}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};