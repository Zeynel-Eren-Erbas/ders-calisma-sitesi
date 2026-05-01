import { useState } from 'react';

// Custom Hook: useLocalStorage
// Neden kullanıyoruz? (Mühendislik prensibi: Abstraction / Soyutlama ve Reusability / Tekrar Kullanılabilirlik)
// Durum (state) yönetimini ve veritabanı (localStorage) işlemlerini tek bir yerde topluyoruz.
// Böylece componentlerimiz daha temiz kalıyor ve aynı mantığı projede tekrar tekrar yazmıyoruz.

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Veriyi okuma işlemi: Sadece ilk render'da çalışması için useState'e bir fonksiyon geçiyoruz (Lazy Initialization)
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("LocalStorage okuma hatası:", error);
      return initialValue;
    }
  });

  // Veriyi yazma işlemi: Hem React state'ini güncelliyoruz hem de LocalStorage'a yazıyoruz
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error("LocalStorage yazma hatası:", error);
    }
  };

  return [storedValue, setValue] as const;
}
