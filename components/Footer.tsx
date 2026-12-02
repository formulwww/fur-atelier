'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState(2024);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer style={{ background: '#1A1A1A', color: '#FFFFFF', padding: '64px 32px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 48 }}>

          {/* Колонка 1: бренд */}
          <div>
            <p style={{ fontFamily: 'Montserrat', fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
              Меховое ателье
            </p>
            <p style={{ fontSize: 14, color: '#999', lineHeight: 1.7, maxWidth: 280 }}>
              Профессиональный ремонт и реставрация меховых изделий в Москве. Работаем с 2000 года.
            </p>
            <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
              <a href="https://wa.me/79252252210" style={{ padding: '7px 16px', background: '#25D366', color: '#FFF', borderRadius: 4, fontSize: 12, fontFamily: 'Montserrat', fontWeight: 600 }}>WA</a>
              <a href="https://t.me/+79252252210" style={{ padding: '7px 16px', background: '#229ED9', color: '#FFF', borderRadius: 4, fontSize: 12, fontFamily: 'Montserrat', fontWeight: 600 }}>TG</a>
            </div>
          </div>

          {/* Колонка 2: навигация */}
          <div>
            <p style={{ fontFamily: 'Montserrat', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C9A961', marginBottom: 20 }}>
              Разделы
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[{ label: 'О нас', href: '#about' }, { label: 'Услуги', href: '#services' }, { label: 'Портфолио', href: '#portfolio' }, { label: 'Контакты', href: '#contacts' }].map(item => (
                <li key={item.href}>
                  <Link href={item.href} style={{ fontSize: 14, color: '#999', transition: 'color 0.2s' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#C9A961')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#999')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 3: контакты */}
          <div>
            <p style={{ fontFamily: 'Montserrat', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C9A961', marginBottom: 20 }}>
              Контакты
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li style={{ fontSize: 14, color: '#999' }}>Кантемировская ул., 29, корп. 1</li>
              <li style={{ fontSize: 14, color: '#999' }}>Москва, этаж 2</li>
              <li>
                <a href="tel:+79252252210" style={{ fontSize: 14, color: '#999', transition: 'color 0.2s' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#C9A961')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#999')}
                >
                  +7 (925) 225-22-10
                </a>
              </li>
              <li style={{ fontSize: 14, color: '#999' }}>Пн–Пт: 10:00–20:00</li>
            </ul>
          </div>
        </div>

        {/* Нижняя строка */}
        <div style={{ borderTop: '1px solid #2C2C2C', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, color: '#555' }}>
            © {year} Меховое ателье. Все права защищены.
          </p>
          <p style={{ fontSize: 13, color: '#555' }}>
            Москва
          </p>
        </div>
      </div>
    </footer>
  );
}
