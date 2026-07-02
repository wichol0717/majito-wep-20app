import type { Producto } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  productosEnCarrito: Producto[];
  quantities: Record<number, number>;
  buyerName: string;
  setBuyerName: (val: string) => void;
  buyerPhone: string;
  setBuyerPhone: (val: string) => void;
  honoreeAddress: string;
  setHonoreeAddress: (val: string) => void;
  paymentMethod: string;
  setPaymentMethod: (val: string) => void;
  updateQuantity: (id: number, delta: number) => void;
  totalItems: number;
  montoTotal: number;
  onConfirm: () => void;
}

export const CartModal = ({
  isOpen, onClose, productosEnCarrito, quantities, buyerName, setBuyerName,
  buyerPhone, setBuyerPhone, honoreeAddress, setHonoreeAddress, paymentMethod,
  setPaymentMethod, updateQuantity, totalItems, montoTotal, onConfirm
}: CartModalProps) => {
  if (!isOpen) return null;

  const MI_WHATSAPP = '5217831450929';
  const COSTO_ENVIO = 80;
  const totalFinal = montoTotal + COSTO_ENVIO;

  const handleSendWhatsApp = () => {
    if (!honoreeAddress.toLowerCase().includes('tuxpan')) {
      alert('Por el momento, solo realizamos entregas en Tuxpan de Rodríguez Cano, Veracruz.');
      return;
    }

    const productosText = productosEnCarrito
      .map(p => `- ${p.nombre} (x${quantities[p.id]}): $${p.precio * quantities[p.id]}`)
      .join('%0A');
    
    const mensaje = `Hola, quiero hacer un pedido en Majito Cake:%0A%0A*Productos:*%0A${productosText}%0A%0A*Envío:* $${COSTO_ENVIO}%0A*Total a pagar:* $${totalFinal}%0A%0A*Datos del cliente:*%0ANombre: ${buyerName}%0ATel: ${buyerPhone}%0ADirección: ${honoreeAddress}%0AMétodo de Pago: ${paymentMethod}`;
    
    window.open(`https://wa.me/${MI_WHATSAPP}?text=${mensaje}`, '_blank');
    onConfirm();
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
      <div style={{ backgroundColor: 'var(--color-crema)', padding: '30px', borderRadius: '20px', width: '90%', maxWidth: '400px', maxHeight: '90vh', overflowY: 'auto' }}>
        <h2 style={{ color: 'var(--color-pink)', textAlign: 'center', marginBottom: '20px' }}>Tu Pedido ({totalItems})</h2>
        
        {productosEnCarrito.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--color-mocha)' }}>El carrito está vacío</p>
        ) : (
          <>
            {productosEnCarrito.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center', color: 'var(--color-mocha)' }}>
                <span>{item.nombre} x{quantities[item.id]}</span>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '2px 8px', cursor: 'pointer' }}>-</button>
                  <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '2px 8px', cursor: 'pointer' }}>+</button>
                  <span>${item.precio * quantities[item.id]}</span>
                </div>
              </div>
            ))}
            
            <div style={{ borderTop: '1px solid var(--color-mocha)', marginTop: '20px', paddingTop: '10px', color: 'var(--color-mocha)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>Subtotal:</span>
                <span>${montoTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>Costo de envío (Tuxpan):</span>
                <span>${COSTO_ENVIO}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: 'var(--color-pink)', marginTop: '10px' }}>
                <span>Total a pagar:</span>
                <span>${totalFinal}</span>
              </div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="majito-input" placeholder="Tu nombre" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
              <input className="majito-input" placeholder="Tu teléfono" value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
              <input className="majito-input" placeholder="Dirección en Tuxpan, Ver." value={honoreeAddress} onChange={(e) => setHonoreeAddress(e.target.value)} />
              <p style={{ fontSize: '12px', color: 'var(--color-pink)', margin: '0', textAlign: 'center' }}>*Solo entregas en Tuxpan, Veracruz</p>
              <select className="majito-input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="">Selecciona método de pago</option>
                <option value="Efectivo">Efectivo</option>
                <option value="Transferencia">Transferencia</option>
              </select>
            </div>

            <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                onClick={handleSendWhatsApp}
                style={{ backgroundColor: '#25D366', color: 'white', border: 'none', padding: '15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Enviar pedido por WhatsApp
              </button>
              <button onClick={onClose} style={{ background: 'transparent', border: '1px solid var(--color-mocha)', padding: '10px', borderRadius: '8px', cursor: 'pointer', color: 'var(--color-mocha)' }}>
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};