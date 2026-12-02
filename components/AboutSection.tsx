'use client';

const stats = [
  { value: '20+', label: 'лет опыта' },
  { value: '1000+', label: 'изделий в год' },
  { value: '4.3★', label: 'рейтинг Яндекс' },
  { value: '2', label: 'мастера' },
];

export default function AboutSection() {
  return (
    <section id="about" style={{ background: '#FFFFFF', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 4fr', gap: 80, alignItems: 'center' }}>

          {/* ─── Левая колонка ─── */}
          <div>
            <span className="gold-line" />
            <h2
              className="font-heading"
              style={{
                fontSize: 'clamp(32px, 3.5vw, 52px)',
                fontWeight: 700,
                color: '#1A1A1A',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: 32,
              }}
            >
              Мастера, которым<br />доверяют дорогие<br />вещи
            </h2>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.75, marginBottom: 20, maxWidth: 480 }}>
              Наше ателье специализируется исключительно на меховых изделиях. Это позволяет нам достичь той глубины мастерства, которая недоступна универсальным ателье.
            </p>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.75, marginBottom: 40, maxWidth: 480 }}>
              Мы работаем с норкой, нутрией, каракулем, песцом и другими видами меха. Каждое изделие получает индивидуальный подход и полное восстановление своих качеств.
            </p>

            {/* Преимущества */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                'Специализация только на меховых изделиях',
                'Работаем с редкими и дорогостоящими видами меха',
                'Гарантия на все виды работ',
                'Деликатная обработка без потери качества',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{
                    flexShrink: 0,
                    marginTop: 4,
                    width: 20, height: 20,
                    borderRadius: '50%',
                    border: '1.5px solid #C9A961',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#C9A961' }} />
                  </div>
                  <p style={{ fontSize: 15, color: '#2C2C2C', lineHeight: 1.5 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Правая колонка: статистика ─── */}
          <div>
            {/* Фото-плейсхолдер */}
            <div style={{
              borderRadius: 8,
              overflow: 'hidden',
              marginBottom: 32,
              aspectRatio: '4/3',
              background: 'linear-gradient(145deg, #EDE8E0 0%, #D8D0C4 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 8,
            }}>
              <div style={{ fontSize: 48, opacity: 0.4 }}>✂️</div>
              <p style={{ fontSize: 12, color: '#AAA', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Интерьер ателье
              </p>
            </div>

            {/* Статистика */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: '#E5E5E5', borderRadius: 8, overflow: 'hidden' }}>
              {stats.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: '#FFFFFF',
                    padding: '28px 24px',
                  }}
                >
                  <p className="font-heading" style={{ fontSize: 32, fontWeight: 700, color: '#1A1A1A', lineHeight: 1 }}>
                    {s.value}
                  </p>
                  <p style={{ fontSize: 13, color: '#999', marginTop: 6 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
