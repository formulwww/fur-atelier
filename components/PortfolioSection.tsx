'use client';

const works = [
  { title: 'Реставрация норковой шубы', category: 'Реставрация', desc: 'Восстановление после длительного хранения, замена подкладки' },
  { title: 'Ремонт разрыва на рукаве', category: 'Ремонт', desc: 'Незаметное восстановление, сохранение оригинального рисунка меха' },
  { title: 'Укорочение шубы из нутрии', category: 'Переделка', desc: 'Изменение длины с сохранением пропорций изделия' },
  { title: 'Чистка каракулевого пальто', category: 'Чистка', desc: 'Удаление загрязнений, восстановление блеска каракуля' },
  { title: 'Перекрой шубы из песца', category: 'Перекрой', desc: 'Создание современного силуэта из классической шубы' },
  { title: 'Замена воротника из норки', category: 'Ремонт', desc: 'Установка нового воротника, точное совпадение фактуры меха' },
];

const categoryColors: Record<string, string> = {
  'Реставрация': '#C9A961',
  'Ремонт':      '#1A1A1A',
  'Переделка':   '#666',
  'Чистка':      '#C9A961',
  'Перекрой':    '#1A1A1A',
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" style={{ background: '#F8F8F8', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Шапка */}
        <div style={{ marginBottom: 64 }}>
          <span className="gold-line" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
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
              Портфолио работ
            </h2>
            <p style={{ fontSize: 15, color: '#999', maxWidth: 280, textAlign: 'right' }}>
              Примеры наших работ — каждое изделие требует индивидуального подхода
            </p>
          </div>
        </div>

        {/* Сетка портфолио — асимметричная */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 48 }}>
          {works.map((w, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: '#FFFFFF',
                borderRadius: 8,
                overflow: 'hidden',
                border: '1px solid #E5E5E5',
              }}
            >
              {/* Плейсхолдер фото */}
              <div style={{
                aspectRatio: i === 0 || i === 4 ? '4/3' : '1/1',
                background: `linear-gradient(145deg, ${i % 2 === 0 ? '#EDE8E0' : '#E8E8E0'} 0%, ${i % 2 === 0 ? '#D8D0C4' : '#D0D0C4'} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{ fontSize: 40, opacity: 0.3 }}>🧥</span>
              </div>

              {/* Информация */}
              <div style={{ padding: '20px 24px' }}>
                {/* Категория */}
                <span style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  background: categoryColors[w.category] || '#999',
                  color: '#FFF',
                  borderRadius: 20,
                  fontSize: 11,
                  fontFamily: 'Montserrat',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  marginBottom: 10,
                }}>
                  {w.category}
                </span>
                <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A', marginBottom: 6 }}>
                  {w.title}
                </h3>
                <p style={{ fontSize: 13, color: '#999', lineHeight: 1.5 }}>
                  {w.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', paddingTop: 16 }}>
          <p style={{ color: '#999', marginBottom: 20, fontSize: 15 }}>
            Хотите узнать стоимость ремонта вашего изделия?
          </p>
          <a
            href="tel:+79252252210"
            style={{
              display: 'inline-block',
              padding: '15px 40px',
              background: '#1A1A1A',
              color: '#FFFFFF',
              fontFamily: 'Montserrat',
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: '0.04em',
              borderRadius: 4,
              transition: 'background 0.25s',
            }}
            onMouseEnter={e => ((e.target as HTMLElement).style.background = '#C9A961')}
            onMouseLeave={e => ((e.target as HTMLElement).style.background = '#1A1A1A')}
          >
            Позвонить и узнать цену
          </a>
        </div>

      </div>
    </section>
  );
}
