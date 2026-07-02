interface BookingModalProps {
  isOpen: boolean;
  buyerName: string;
  buyerPhone: string;
  honoreeAddress: string;
  bookingData: { date: string; package: string };
  currentDateView: Date;
  days: number;
  firstDay: number;
  onInputChange: (field: string, value: string) => void;
  onDateChange: (newDate: Date) => void;
  onBookingDataChange: (field: string, value: string) => void;
  onClose: () => void;
}

export const BookingModal = ({ isOpen, buyerName, buyerPhone, honoreeAddress, bookingData, currentDateView, days, firstDay, onInputChange, onDateChange, onBookingDataChange, onClose }: BookingModalProps) => {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(255, 242, 230, 0.95)', zIndex: 4000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', overflowY: 'auto' }}>
      <div style={{ backgroundColor: 'var(--color-sunset)', padding: '20px', borderRadius: '30px', border: '1.5px solid var(--color-pink)', width: '100%', maxWidth: '350px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 style={{ color: 'var(--color-pink)', textAlign: 'center', margin: 0 }}>Reservar Evento</h2>
        <input className="majito-input" placeholder="Nombre" value={buyerName} onChange={(e) => onInputChange('buyerName', e.target.value)} />
        <input className="majito-input" placeholder="Tu WhatsApp" value={buyerPhone} onChange={(e) => onInputChange('buyerPhone', e.target.value)} />
        <input className="majito-input" placeholder="Dirección del lugar" value={honoreeAddress} onChange={(e) => onInputChange('honoreeAddress', e.target.value)} />
        <select className="majito-input" value={bookingData.package} onChange={(e) => onBookingDataChange('package', e.target.value)}>
          <option value="" disabled style={{background: 'var(--color-sunset)', color: 'var(--color-mocha)'}}>Selecciona paquete</option>
          <option value="50" style={{background: 'var(--color-sunset)', color: 'var(--color-mocha)'}}>Paquete 1: 50 personas</option>
          <option value="100" style={{background: 'var(--color-sunset)', color: 'var(--color-mocha)'}}>Paquete 2: 100 personas</option>
          <option value="150" style={{background: 'var(--color-sunset)', color: 'var(--color-mocha)'}}>Paquete 3: 150 personas</option>
        </select>
        <div style={{ color: 'var(--color-mocha)', fontSize: '12px', padding: '10px 0' }}>
          <label>Selecciona fecha:</label>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', marginTop: '10px' }}>
            <button onClick={() => onDateChange(new Date(currentDateView.setMonth(currentDateView.getMonth() - 1)))} style={{ background: 'none', border: 'none', color: 'var(--color-pink)', cursor: 'pointer' }}>◀</button>
            <span>{currentDateView.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}</span>
            <button onClick={() => onDateChange(new Date(currentDateView.setMonth(currentDateView.getMonth() + 1)))} style={{ background: 'none', border: 'none', color: 'var(--color-pink)', cursor: 'pointer' }}>▶</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' }}>
            {['Do','Lu','Ma','Mi','Ju','Vi','Sa'].map(d => <div key={d} style={{ textAlign: 'center', fontWeight: 'bold' }}>{d}</div>)}
            {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
            {Array.from({ length: days }).map((_, i) => (
              <button key={i} onClick={() => onBookingDataChange('date', `${i + 1}/${currentDateView.getMonth() + 1}/${currentDateView.getFullYear()}`)} style={{ background: bookingData.date === `${i + 1}/${currentDateView.getMonth() + 1}/${currentDateView.getFullYear()}` ? 'var(--color-pink)' : 'transparent', color: bookingData.date === `${i + 1}/${currentDateView.getMonth() + 1}/${currentDateView.getFullYear()}` ? 'var(--color-crema)' : 'var(--color-mocha)', border: 'none', borderRadius: '50%', padding: '5px', cursor: 'pointer' }}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <button onClick={onClose} style={{ backgroundColor: 'var(--color-pink)', color: 'var(--color-crema)', border: 'none', borderRadius: '10px', padding: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Confirmar Reserva</button>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--color-orange)', cursor: 'pointer' }}>Cerrar</button>
      </div>
    </div>
  );
};