'use client';

const services = [
  {
    num: '01',
    title: 'Чистка и восстановление',
    desc: 'Профессиональная чистка, восстановление блеска и пушистости меха без повреждений. Удаление пятен, восстановление цвета.',
    tags: ['Норка', 'Нутрия', 'Каракуль', 'Песец'],
  },
  {
    num: '02',
    title: 'Ремонт и переделка',
    desc: 'Ремонт разрывов и порезов, подшивка, переделка длины, сужение и расширение кроя согласно вашим пожеланиям.',
    tags: ['Шубы', 'Пальто', 'Жилеты', 'Шапки'],
  },
  {
    num: '03',
    title: 'Реставрация',
    desc: 'Восстановление сильно изношенных меховых изделий. Замена отдельных частей, перекрой, обновление подкладки.',
    tags: ['Антиквариат', 'Редкие меха', 'Перекрой'],
  },
  {
    num: '04',
    title: 'Хранение и консервация',
    desc: 'Профессиональное хранение меховых изделий в правильных температурных условиях. Обработка защитными средствами.',
    tags: ['Сезонное хранение', 'Упаковка'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" style={{ background: '#F8F8F8', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Шапка секции */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 64, alignItems: 'end' }}>
          <div>
            <span className="gold-line" />
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', fontWeight: 700, color: '#1A1A1A', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Что мы<br />умеем делать
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.7, maxWidth: 400 }}>
              Полный спектр услуг по уходу и восстановлению меховых изделий. Работаем с любым типом меха, любой сложностью.
            </p>
          </div>
        </div>

        {/* Сетка услуг */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
          {services.map((s, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: '#FFFFFF',
                padding: '48px 40px',
                borderRadius: i === 0 ? '8px 0 0 0' : i === 1 ? '0 8px 0 0' : i === 2 ? '0 0 0 8px' : '0 0 8px 0',
                border: '1px solid #E5E5E5',
                cursor: 'default',
              }}
            >
              {/* Номер */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <span style={{ fontFamily: 'Montserrat', fontSize: 48, fontWeight: 700, color: '#F0F0F0', lineHeight: 1 }}>
                  {s.num}
                </span>
              </div>

              {/* Заголовок */}
              <h3 className="font-heading" style={{ fontSize: 20, fontWeight: 600, color: '#1A1A1A', marginBottom: 12 }}>
                {s.title}
              </h3>

              {/* Описание */}
              <p style={{ fontSize: 15, color: '#666', lineHeight: 1.6, marginBottom: 24 }}>
                {s.desc}
              </p>

              {/* Теги */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {s.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: '4px 12px',
                      border: '1px solid #E5E5E5',
                      borderRadius: 20,
                      fontSize: 12,
                      color: '#999',
                      fontFamily: 'Montserrat',
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
