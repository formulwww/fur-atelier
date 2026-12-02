'use client';

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Фоновый декоративный градиент */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '55%',
          height: '100%',
          background: 'linear-gradient(135deg, #FAFAFA 0%, #F0EDE8 100%)',
          zIndex: 0,
        }}
      />

      <div
        className="relative"
        style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 32px 100px', zIndex: 1 }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>

          {/* ─── Левая колонка: текст ─── */}
          <div className="anim-fade-up">
            {/* Надпись-пометка */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <div style={{ width: 36, height: 1, background: '#C9A961' }} />
              <span style={{ fontFamily: 'Inter', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A961', fontWeight: 500 }}>
                Профессиональное ателье · Москва
              </span>
            </div>

            {/* Заголовок */}
            <h1
              className="font-heading"
              style={{
                fontSize: 'clamp(40px, 4.5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.1,
                color: '#1A1A1A',
                marginBottom: 24,
                letterSpacing: '-0.02em',
              }}
            >
              Экспертный<br />
              ремонт<br />
              меховых<br />
              <span style={{ color: '#C9A961' }}>изделий</span>
            </h1>

            {/* Описание */}
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: '#666666',
                maxWidth: 420,
                marginBottom: 40,
              }}
            >
              Реставрация, ремонт и чистка меховых шуб, пальто и аксессуаров.
              Работаем с норкой, нутрией, песцом, каракулем.
            </p>

            {/* CTA кнопки */}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 56 }}>
              <a
                href="tel:+79252252210"
                style={{
                  display: 'inline-block',
                  padding: '15px 36px',
                  background: '#C9A961',
                  color: '#FFFFFF',
                  fontFamily: 'Montserrat',
                  fontWeight: 600,
                  fontSize: 14,
                  letterSpacing: '0.04em',
                  borderRadius: 4,
                  transition: 'background 0.25s ease',
                }}
                onMouseEnter={e => ((e.target as HTMLElement).style.background = '#A88840')}
                onMouseLeave={e => ((e.target as HTMLElement).style.background = '#C9A961')}
              >
                Позвонить сейчас
              </a>
              <a
                href="#services"
                style={{
                  display: 'inline-block',
                  padding: '14px 36px',
                  border: '1.5px solid #1A1A1A',
                  color: '#1A1A1A',
                  fontFamily: 'Montserrat',
                  fontWeight: 600,
                  fontSize: 14,
                  letterSpacing: '0.04em',
                  borderRadius: 4,
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  const el = e.target as HTMLElement;
                  el.style.background = '#1A1A1A';
                  el.style.color = '#FFFFFF';
                }}
                onMouseLeave={e => {
                  const el = e.target as HTMLElement;
                  el.style.background = 'transparent';
                  el.style.color = '#1A1A1A';
                }}
              >
                Наши услуги
              </a>
            </div>

            {/* Разделитель + рейтинг */}
            <div style={{ borderTop: '1px solid #E5E5E5', paddingTop: 28, display: 'flex', gap: 48 }}>
              {/* Рейтинг */}
              <div>
                <div style={{ display: 'flex', gap: 3, marginBottom: 4 }}>
                  {[1,2,3,4].map(i => (
                    <span key={i} style={{ color: '#C9A961', fontSize: 16 }}>★</span>
                  ))}
                  <span style={{ color: '#D4D4D4', fontSize: 16 }}>★</span>
                </div>
                <p style={{ fontSize: 13, color: '#999', lineHeight: 1.3 }}>4.3 · Яндекс Карты</p>
              </div>
              {/* Метрика */}
              <div>
                <p style={{ fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#1A1A1A', lineHeight: 1 }}>20+</p>
                <p style={{ fontSize: 13, color: '#999', lineHeight: 1.3, marginTop: 4 }}>лет работы</p>
              </div>
              {/* Метрика */}
              <div>
                <p style={{ fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#1A1A1A', lineHeight: 1 }}>1000+</p>
                <p style={{ fontSize: 13, color: '#999', lineHeight: 1.3, marginTop: 4 }}>изделий отремонтировано</p>
              </div>
            </div>
          </div>

          {/* ─── Правая колонка: визуал ─── */}
          <div className="anim-fade-up anim-delay-2" style={{ position: 'relative' }}>
            {/* Главный прямоугольник-фото */}
            <div style={{
              position: 'relative',
              borderRadius: 8,
              overflow: 'hidden',
              aspectRatio: '4/5',
              background: 'linear-gradient(145deg, #EDE8E0 0%, #D8D0C4 100%)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.10)',
            }}>
              {/* Плейсхолдер текстуры меха */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: 12,
              }}>
                <div style={{ fontSize: 72, opacity: 0.4 }}>🧥</div>
                <p style={{ fontSize: 13, color: '#999', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Фото работ ателье
                </p>
                <p style={{ fontSize: 11, color: '#BBB', textAlign: 'center', maxWidth: 180 }}>
                  Заменить на реальные фото при передаче сайта клиенту
                </p>
              </div>

              {/* Нижняя плашка */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '20px 24px',
                background: 'linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 100%)',
              }}>
                <p style={{ color: '#fff', fontFamily: 'Montserrat', fontWeight: 600, fontSize: 15 }}>
                  Меховое ателье
                </p>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 2 }}>
                  Кантемировская ул., 29 · этаж 2
                </p>
              </div>
            </div>

            {/* Плавающая карточка: время работы */}
            <div style={{
              position: 'absolute',
              top: 32,
              right: -24,
              background: '#FFFFFF',
              borderRadius: 8,
              padding: '14px 20px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
              minWidth: 160,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50' }} />
                <span style={{ fontFamily: 'Montserrat', fontSize: 12, fontWeight: 600, color: '#1A1A1A' }}>
                  Открыто
                </span>
              </div>
              <p style={{ fontSize: 13, color: '#666' }}>До 20:00</p>
              <p style={{ fontSize: 11, color: '#C9A961', marginTop: 4, fontWeight: 500 }}>
                +7 (925) 225-22-10
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
