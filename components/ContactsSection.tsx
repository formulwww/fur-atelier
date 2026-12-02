'use client';

export default function ContactsSection() {
  return (
    <section id="contacts" style={{ background: '#FFFFFF', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Шапка */}
        <div style={{ marginBottom: 64 }}>
          <span className="gold-line" />
          <h2
            className="font-heading"
            style={{
              fontSize: 'clamp(32px, 3.5vw, 52px)',
              fontWeight: 700,
              color: '#1A1A1A',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            Свяжитесь с нами
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>

          {/* ─── Левая колонка: информация ─── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>

            {/* Телефон */}
            <div>
              <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A961', fontFamily: 'Montserrat', fontWeight: 500, marginBottom: 8 }}>
                Телефон
              </p>
              <a
                href="tel:+79252252210"
                style={{ fontSize: 28, fontFamily: 'Montserrat', fontWeight: 700, color: '#1A1A1A', display: 'block', marginBottom: 8 }}
              >
                +7 (925) 225-22-10
              </a>
              <div style={{ display: 'flex', gap: 16 }}>
                <a
                  href="https://wa.me/79252252210"
                  style={{
                    padding: '8px 20px',
                    background: '#25D366',
                    color: '#FFF',
                    borderRadius: 4,
                    fontSize: 13,
                    fontFamily: 'Montserrat',
                    fontWeight: 600,
                  }}
                >
                  WhatsApp
                </a>
                <a
                  href="https://t.me/+79252252210"
                  style={{
                    padding: '8px 20px',
                    background: '#229ED9',
                    color: '#FFF',
                    borderRadius: 4,
                    fontSize: 13,
                    fontFamily: 'Montserrat',
                    fontWeight: 600,
                  }}
                >
                  Telegram
                </a>
              </div>
            </div>

            {/* Адрес */}
            <div>
              <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A961', fontFamily: 'Montserrat', fontWeight: 500, marginBottom: 8 }}>
                Адрес
              </p>
              <p style={{ fontSize: 20, fontFamily: 'Montserrat', fontWeight: 600, color: '#1A1A1A', lineHeight: 1.3, marginBottom: 8 }}>
                Кантемировская ул., 29, корп. 1
              </p>
              <p style={{ fontSize: 15, color: '#666' }}>Москва, этаж 2</p>
              <p style={{ fontSize: 13, color: '#999', marginTop: 4 }}>
                Ближайшее метро: Кантемировская — 720 м
              </p>
            </div>

            {/* Часы работы */}
            <div>
              <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A961', fontFamily: 'Montserrat', fontWeight: 500, marginBottom: 12 }}>
                Часы работы
              </p>
              {[
                { days: 'Понедельник — Пятница', hours: '10:00 — 20:00' },
                { days: 'Суббота', hours: '10:00 — 18:00' },
                { days: 'Воскресенье', hours: 'Выходной' },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 0',
                    borderBottom: '1px solid #E5E5E5',
                  }}
                >
                  <span style={{ fontSize: 14, color: '#666' }}>{row.days}</span>
                  <span style={{
                    fontSize: 14,
                    fontFamily: 'Montserrat',
                    fontWeight: 600,
                    color: row.hours === 'Выходной' ? '#999' : '#1A1A1A',
                  }}>
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* ─── Правая колонка: форма ─── */}
          <div>
            <div style={{
              background: '#F8F8F8',
              borderRadius: 8,
              padding: '48px',
              border: '1px solid #E5E5E5',
            }}>
              <h3 className="font-heading" style={{ fontSize: 22, fontWeight: 600, color: '#1A1A1A', marginBottom: 8 }}>
                Задать вопрос
              </h3>
              <p style={{ fontSize: 14, color: '#999', marginBottom: 32, lineHeight: 1.5 }}>
                Опишите ваше изделие — мы оценим стоимость работ и свяжемся с вами
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    border: '1px solid #E5E5E5',
                    borderRadius: 4,
                    fontSize: 15,
                    color: '#1A1A1A',
                    background: '#FFFFFF',
                    outline: 'none',
                    fontFamily: 'Inter',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#C9A961')}
                  onBlur={e => (e.target.style.borderColor = '#E5E5E5')}
                />
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    border: '1px solid #E5E5E5',
                    borderRadius: 4,
                    fontSize: 15,
                    color: '#1A1A1A',
                    background: '#FFFFFF',
                    outline: 'none',
                    fontFamily: 'Inter',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#C9A961')}
                  onBlur={e => (e.target.style.borderColor = '#E5E5E5')}
                />
                <textarea
                  placeholder="Опишите изделие и что нужно сделать"
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    border: '1px solid #E5E5E5',
                    borderRadius: 4,
                    fontSize: 15,
                    color: '#1A1A1A',
                    background: '#FFFFFF',
                    outline: 'none',
                    fontFamily: 'Inter',
                    resize: 'none',
                    lineHeight: 1.6,
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#C9A961')}
                  onBlur={e => (e.target.style.borderColor = '#E5E5E5')}
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '15px',
                    background: '#C9A961',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 4,
                    fontFamily: 'Montserrat',
                    fontWeight: 600,
                    fontSize: 14,
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    transition: 'background 0.25s',
                  }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.background = '#A88840')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.background = '#C9A961')}
                >
                  Отправить запрос
                </button>
              </div>

              <p style={{ fontSize: 12, color: '#BBB', marginTop: 16, textAlign: 'center' }}>
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
