import type { Producto } from '../types/index';

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVela: () => void;
  onFinalize: () => void;
  montoTotal: number;
  productosEnCarrito: Producto[];
}

export const UpsellModal = ({
  isOpen,
  onClose,
  onAddVela,
  onFinalize,
  montoTotal = 0,
  productosEnCarrito = [],
}: UpsellModalProps) => {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(255, 242, 230, 0.95)', zIndex: 5000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ backgroundColor: 'var(--color-sunset)', padding: '25px', borderRadius: '30px', border: '1.5px solid var(--color-pink)', width: '100%', maxWidth: '350px', textAlign: 'center', maxHeight: '80vh', overflowY: 'auto' }}>
        <h2 style={{ color: 'var(--color-pink)', margin: '0 0 20px 0' }}>¿Quieres agregar algo especial?</h2>
        
        <button onClick={() => { onAddVela(); onClose(); }} style={{ width: '100%', margin: '5px 0 20px 0', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-pink)', background: 'white', cursor: 'pointer', color: 'var(--color-mocha)' }}>
          🕯️ Agregar Vela (+ $50)
        </button>
        
        <div style={{ marginTop: '20px', borderTop: '1px solid var(--color-pink)', paddingTop: '15px' }}>
            <p style={{ color: 'var(--color-mocha)', fontSize: '14px', marginBottom: '10px' }}>
              Total en carrito: ${montoTotal} ({productosEnCarrito.length} artículos)
            </p>
            <button onClick={onFinalize} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', background: 'var(--color-pink)', cursor: 'pointer', color: 'var(--color-crema)', fontWeight: 'bold' }}>
              Finalizar Pedido
            </button>
        </div>

        <button onClick={onClose} style={{ width: '100%', marginTop: '15px', background: 'none', border: 'none', color: 'var(--color-orange)', cursor: 'pointer', textDecoration: 'underline' }}>
          Cerrar
        </button>
      </div>
    </div>
  );
};