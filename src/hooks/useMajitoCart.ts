import { useState, useEffect } from 'react';
import type { Producto } from '../types';

export const useMajitoCart = (productos: Producto[]) => {
  // Helper para inicializar estado desde localStorage
  const getInitial = <T>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  };

  const [quantities, setQuantities] = useState<Record<number, number>>(() => getInitial('majito-quantities', {}));
  const [buyerName, setBuyerName] = useState<string>(() => getInitial('majito-buyerName', ""));
  const [buyerPhone, setBuyerPhone] = useState<string>(() => getInitial('majito-buyerPhone', ""));
  const [buyerAddress, setBuyerAddress] = useState<string>(() => getInitial('majito-buyerAddress', ""));
  const [paymentMethod, setPaymentMethod] = useState<string>(() => getInitial('majito-paymentMethod', ""));
  const [honoreeName, setHonoreeName] = useState<string>(() => getInitial('majito-honoreeName', ""));
  const [honoreePhone, setHonoreePhone] = useState<string>(() => getInitial('majito-honoreePhone', ""));
  const [honoreeAddress, setHonoreeAddress] = useState<string>(() => getInitial('majito-honoreeAddress', ""));
  const [bookingData, setBookingData] = useState<{date: string, package: string}>(() => getInitial('majito-bookingData', { date: '', package: '' }));

  // Estados que NO necesitan persistencia (UI toggles)
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isUpsellOpen, setIsUpsellOpen] = useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [giftProduct, setGiftProduct] = useState<Producto | null>(null);
  const [giftQuantity, setGiftQuantity] = useState<number>(1);

  // Efectos para persistencia
  useEffect(() => { localStorage.setItem('majito-quantities', JSON.stringify(quantities)); }, [quantities]);
  useEffect(() => { localStorage.setItem('majito-buyerName', JSON.stringify(buyerName)); }, [buyerName]);
  useEffect(() => { localStorage.setItem('majito-buyerPhone', JSON.stringify(buyerPhone)); }, [buyerPhone]);
  useEffect(() => { localStorage.setItem('majito-buyerAddress', JSON.stringify(buyerAddress)); }, [buyerAddress]);
  useEffect(() => { localStorage.setItem('majito-paymentMethod', JSON.stringify(paymentMethod)); }, [paymentMethod]);
  useEffect(() => { localStorage.setItem('majito-honoreeName', JSON.stringify(honoreeName)); }, [honoreeName]);
  useEffect(() => { localStorage.setItem('majito-honoreePhone', JSON.stringify(honoreePhone)); }, [honoreePhone]);
  useEffect(() => { localStorage.setItem('majito-honoreeAddress', JSON.stringify(honoreeAddress)); }, [honoreeAddress]);
  useEffect(() => { localStorage.setItem('majito-bookingData', JSON.stringify(bookingData)); }, [bookingData]);

  const totalItems = Object.values(quantities).reduce((acc, curr) => acc + curr, 0);
  const productosEnCarrito = productos.filter(p => (quantities[p.id] || 0) > 0);
  const montoTotal = productosEnCarrito.reduce((acc, item) => acc + (item.precio * quantities[item.id]), 0);

  const updateQuantity = (id: number, delta: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));
  };

  return {
    quantities,
    setQuantities,
    selectedProduct,
    setSelectedProduct,
    isCartOpen,
    setIsCartOpen,
    isUpsellOpen,
    setIsUpsellOpen,
    isBookingOpen,
    setIsBookingOpen,
    buyerName,
    setBuyerName,
    buyerPhone,
    setBuyerPhone,
    buyerAddress,
    setBuyerAddress,
    paymentMethod,
    setPaymentMethod,
    honoreeName,
    setHonoreeName,
    honoreePhone,
    setHonoreePhone,
    honoreeAddress,
    setHonoreeAddress,
    bookingData,
    setBookingData,
    giftProduct,
    setGiftProduct,
    giftQuantity,
    setGiftQuantity,
    totalItems,
    productosEnCarrito,
    montoTotal,
    updateQuantity
  };
};