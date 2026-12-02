'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E5E5E5',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Логотип */}
        <Link
          href="/"
          style={{
            fontFamily: 'Montserrat',
            fontSize: 18,
            fontWeight: 700,
            color: '#1A1A1A',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#C9A961')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#1A1A1A')}
        >
          Меховое ателье
        </Link>

        {/* Навигация (desktop) */}
        <nav style={{ display: 'none', gap: 32 }} className="md:flex">
          {['О нас', 'Услуги', 'Портфолио', 'Контакты'].map((item, i) => (
            <Link
              key={i}
              href={`#${item === 'О нас' ? 'about' : item === 'Услуги' ? 'services' : item === 'Портфолио' ? 'portfolio' : 'contacts'}`}
              style={{
                fontSize: 15,
                color: '#666',
                fontWeight: 500,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#C9A961')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#666')}
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA (desktop) */}
        <a
          href="tel:+79252252210"
          style={{
            display: 'none',
            padding: '10px 24px',
            background: '#C9A961',
            color: '#FFFFFF',
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 13,
            borderRadius: 4,
            transition: 'background 0.2s',
          }}
          className="md:block"
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#A88840')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#C9A961')}
        >
          Позвонить
        </a>

        {/* Мобильная кнопка меню */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'block',
            background: 'none',
            border: 'none',
            fontSize: 24,
            cursor: 'pointer',
            color: '#1A1A1A',
            padding: 0,
          }}
          className="md:hidden"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Мобильное меню */}
      {mobileMenuOpen && (
        <nav
          style={{
            background: '#FFFFFF',
            borderTop: '1px solid #E5E5E5',
            padding: '16px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {['О нас', 'Услуги', 'Портфолио', 'Контакты'].map((item, i) => (
            <Link
              key={i}
              href={`#${item === 'О нас' ? 'about' : item === 'Услуги' ? 'services' : item === 'Портфолио' ? 'portfolio' : 'contacts'}`}
              style={{
                fontSize: 15,
                color: '#666',
                fontWeight: 500,
                padding: '8px 0',
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <a
            href="tel:+79252252210"
            style={{
              marginTop: 8,
              padding: '12px',
              background: '#C9A961',
              color: '#FFFFFF',
              textAlign: 'center',
              fontFamily: 'Montserrat',
              fontWeight: 600,
              fontSize: 13,
              borderRadius: 4,
            }}
          >
            Позвонить
          </a>
        </nav>
      )}
    </header>
  );
}
