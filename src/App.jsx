import ComunidadTeasyClean from "./components/ComunidadTeasyClean";
import { useState } from 'react';
import './App.css';

const WHATSAPP_NUMBER = '393793632752';
const DISPLAY_PHONE = '+39 379 363 2752';
const CONTACT_EMAIL = 'teasycleantorino@gmail.com';

const CONTENT = {
  it: {
    nav: { services: 'Servizi', zones: 'Torino', quote: 'Preventivo' },
    eyebrow: 'Servizio di pulizia professionale · Torino',
    title: 'Spazi impeccabili a Torino, senza pensieri.',
    subtitle:
      'TeasyClean affianca famiglie, proprietari di casa e uffici a Torino con interventi puntuali, trasparenti e su misura per ogni esigenza.',
    ctaPrimary: 'Richiedi un preventivo',
    ctaSecondary: 'Scopri i servizi',
    trustItems: [
      { title: 'Prodotti sicuri', desc: 'Detergenti efficaci e adatti ad ambienti domestici e professionali.' },
      { title: 'Massima puntualità', desc: 'Interventi programmati rispettando i tuoi orari a Torino.' },
      { title: 'Preventivo chiaro', desc: 'Nessun costo nascosto: definiamo tutto prima di iniziare.' },
    ],
    servicesTitle: 'I nostri servizi',
    servicesSubtitle: 'Seleziona un servizio per precompilare la richiesta di preventivo.',
    selectBtn: 'Scegli questo servizio →',
    services: [
      {
        id: 'casa',
        title: 'Pulizia Casa & Appartamenti',
        desc: 'Manutenzione periodica o pulizia profonda per abitazioni a Torino, con prodotti sicuri e cura dei dettagli.',
        tag: 'Residenziale',
      },
      {
        id: 'uffici',
        title: 'Pulizia Uffici & Studi',
        desc: 'Spazi di lavoro sempre ordinati e igienizzati prima dell’apertura o a fine giornata, con orari flessibili.',
        tag: 'Business',
      },
      {
        id: 'fine-locazione',
        title: 'Cambio Casa & Fine Locazione',
        desc: 'Intervento completo su cucine, bagni, infissi e superfici per consegne di chiavi o traslochi senza stress.',
        tag: 'Su misura',
      },
    ],
    zonesTitle: 'Attivi in tutta Torino',
    zonesSubtitle: 'Interventi programmati nei principali quartieri della città e prima cintura.',
    zones: ['Centro & Crocetta', 'San Salvario & Vanchiglia', 'Cit Turin & Cenisia', 'Santa Rita & Lingotto'],
    formTitle: 'Richiedi un preventivo',
    formSubtitle: 'Compila il modulo: potrai inviarci subito i dettagli su WhatsApp o attendere il nostro contatto.',
    labels: {
      service: 'Servizio selezionato',
      name: 'Nome o azienda',
      namePh: 'Es. Giulia Rossi / Studio Alfa',
      contact: 'Telefono o email',
      contactPh: 'Es. +39 379 363 2752 o nome@email.it',
      zone: 'Zona di Torino',
      notes: 'Metratura approssimativa o note',
      notesPh: 'Es. Bilocale di 60 mq, frequenza settimanale...',
      submit: 'Prepara richiesta',
    },
    confirm: (name, service, zone) =>
      `Grazie ${name}! Richiesta pronta per ${service} (${zone}). Inviala ora su WhatsApp per una risposta rapida:`,
    whatsappBtn: 'Invia su WhatsApp',
    copyBtn: 'Copia riepilogo',
    copiedBtn: 'Copiato!',
    whatsappMsg: (name, contact, service, zone, notes) =>
      `Ciao TeasyClean! Vorrei un preventivo:\n• Servizio: ${service}\n• Zona Torino: ${zone}\n• Nome: ${name}\n• Contatto: ${contact}${notes ? `\n• Note: ${notes}` : ''}`,
    directContactTitle: 'Contatto diretto Torino',
    directContactHours: 'Lun – Sab · 08:00 – 19:30',
    footer: 'Servizi di pulizia a Torino',
  },
  es: {
    nav: { services: 'Servicios', zones: 'Turín', quote: 'Presupuesto' },
    eyebrow: 'Servicio de limpieza profesional · Turín',
    title: 'Espacios impecables en Turín, sin preocupaciones.',
    subtitle:
      'TeasyClean acompaña a familias, propietarios y oficinas en Turín con servicios puntuales, transparentes y a medida.',
    ctaPrimary: 'Solicitar presupuesto',
    ctaSecondary: 'Ver servicios',
    trustItems: [
      { title: 'Productos seguros', desc: 'Detergentes eficaces y adecuados para hogares y oficinas.' },
      { title: 'Máxima puntualidad', desc: 'Servicios programados respetando tus horarios en Turín.' },
      { title: 'Presupuesto claro', desc: 'Sin costes ocultos: definimos cada detalle antes de empezar.' },
    ],
    servicesTitle: 'Nuestros servicios',
    servicesSubtitle: 'Selecciona un servicio para rellenar automáticamente tu solicitud.',
    selectBtn: 'Elegir este servicio →',
    services: [
      {
        id: 'casa',
        title: 'Limpieza de Hogar y Apartamentos',
        desc: 'Mantenimiento periódico o limpieza a fondo para viviendas en Turín, con productos seguros y atención al detalle.',
        tag: 'Residencial',
      },
      {
        id: 'uffici',
        title: 'Limpieza de Oficinas y Estudios',
        desc: 'Espacios de trabajo siempre ordenados y desinfectados antes de abrir o al cierre, con horarios flexibles.',
        tag: 'Empresas',
      },
      {
        id: 'fine-locazione',
        title: 'Mudanzas y Fin de Alquiler',
        desc: 'Limpieza integral de cocinas, baños, ventanas y superficies para entregas de llaves o traslados sin estrés.',
        tag: 'A medida',
      },
    ],
    zonesTitle: 'Operamos en toda Turín',
    zonesSubtitle: 'Servicios programados en los principales barrios de la ciudad y alrededores.',
    zones: ['Centro y Crocetta', 'San Salvario y Vanchiglia', 'Cit Turin y Cenisia', 'Santa Rita y Lingotto'],
    formTitle: 'Solicita un presupuesto',
    formSubtitle: 'Rellena el formulario: podrás enviarnos los detalles al instante por WhatsApp.',
    labels: {
      service: 'Servicio seleccionado',
      name: 'Nombre o empresa',
      namePh: 'Ej. Giulia Rossi / Estudio Alfa',
      contact: 'Teléfono o correo electrónico',
      contactPh: 'Ej. +39 379 363 2752 o nombre@email.it',
      zone: 'Zona de Turín',
      notes: 'Metros aproximados o notas',
      notesPh: 'Ej. Piso de 60 m², frecuencia semanal...',
      submit: 'Preparar solicitud',
    },
    confirm: (name, service, zone) =>
      `¡Gracias ${name}! Solicitud lista para ${service} (${zone}). Envíanosla por WhatsApp para responderte rápido:`,
    whatsappBtn: 'Enviar por WhatsApp',
    copyBtn: 'Copiar resumen',
    copiedBtn: '¡Copiado!',
    whatsappMsg: (name, contact, service, zone, notes) =>
      `¡Hola TeasyClean! Quisiera pedir presupuesto:\n• Servicio: ${service}\n• Zona Turín: ${zone}\n• Nombre: ${name}\n• Contacto: ${contact}${notes ? `\n• Notas: ${notes}` : ''}`,
    directContactTitle: 'Contacto directo Turín',
    directContactHours: 'Lun – Sáb · 08:00 – 19:30',
    footer: 'Servicios de limpieza en Turín',
  },
};

export default function App() {
  const [lang, setLang] = useState('es');
  const t = CONTENT[lang];

  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [selectedZoneIndex, setSelectedZoneIndex] = useState(0);
  const [formData, setFormData] = useState({ name: '', contact: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLangChange = (newLang) => {
    setLang(newLang);
  };

  const handleSelectService = (index) => {
    setSelectedServiceIndex(index);
    setSubmitted(false);
    document.getElementById('preventivo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim()) return;
    setSubmitted(true);
    setCopied(false);
  };

  const summaryText = t.whatsappMsg(
    formData.name,
    formData.contact,
    t.services[selectedServiceIndex].title,
    t.zones[selectedZoneIndex],
    formData.notes.trim()
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="page">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          TeasyClean
        </a>
        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#servizi">{t.nav.services}</a>
          <a href="#zone">{t.nav.zones}</a>
          <div className="lang-switch" role="group" aria-label="Idioma">
            <button
              type="button"
              className={lang === 'es' ? 'lang-btn active' : 'lang-btn'}
              onClick={() => handleLangChange('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={lang === 'it' ? 'lang-btn active' : 'lang-btn'}
              onClick={() => handleLangChange('it')}
            >
              IT
            </button>
          </div>
          <a href="#preventivo" className="nav-cta">
            {t.nav.quote}
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="hero-subtitle">{t.subtitle}</p>
          <div className="hero-actions">
            <a href="#preventivo" className="btn-primary">
              {t.ctaPrimary}
            </a>
            <a href="#servizi" className="btn-secondary">
              {t.ctaSecondary}
            </a>
          </div>

          <div className="trust-grid">
            {t.trustItems.map((item) => (
              <div key={item.title} className="trust-item">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="servizi" className="section">
          <div className="section-header">
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesSubtitle}</p>
          </div>

          <div className="grid-cards">
            {t.services.map((service, index) => (
              <article key={service.id} className="card">
                <span className="badge">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <button
                  type="button"
                  className="card-btn"
                  onClick={() => handleSelectService(index)}
                >
                  {t.selectBtn}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="zone" className="section section-soft">
          <div className="section-header">
            <h2>{t.zonesTitle}</h2>
            <p>{t.zonesSubtitle}</p>
          </div>
          <div className="zones-list">
            {t.zones.map((zone) => (
              <span key={zone} className="zone-pill">
                {zone}
              </span>
            ))}
          </div>
        </section>

        <section id="preventivo" className="section">
          <div className="section-header">
            <h2>{t.formTitle}</h2>
            <p>{t.formSubtitle}</p>
          </div>

          <div className="quote-layout">
            <form className="quote-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="service">{t.labels.service}</label>
                <select
                  id="service"
                  value={selectedServiceIndex}
                  onChange={(e) => setSelectedServiceIndex(Number(e.target.value))}
                >
                  {t.services.map((s, idx) => (
                    <option key={s.id} value={idx}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">{t.labels.name}</label>
                  <input
                    id="name"
                    type="text"
                    placeholder={t.labels.namePh}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact">{t.labels.contact}</label>
                  <input
                    id="contact"
                    type="text"
                    placeholder={t.labels.contactPh}
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="zone">{t.labels.zone}</label>
                <select
                  id="zone"
                  value={selectedZoneIndex}
                  onChange={(e) => setSelectedZoneIndex(Number(e.target.value))}
                >
                  {t.zones.map((z, idx) => (
                    <option key={z} value={idx}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="notes">{t.labels.notes}</label>
                <textarea
                  id="notes"
                  rows="3"
                  placeholder={t.labels.notesPh}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary">
                {t.labels.submit}
              </button>

              {submitted && (
                <div className="confirmation" role="status">
                  <p className="confirm-text">
                    {t.confirm(
                      formData.name,
                      t.services[selectedServiceIndex].title,
                      t.zones[selectedZoneIndex]
                    )}
                  </p>
                  <div className="confirm-actions">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp"
                    >
                      {t.whatsappBtn}
                    </a>
                    <button type="button" className="btn-secondary" onClick={handleCopy}>
                      {copied ? t.copiedBtn : t.copyBtn}
                    </button>
                  </div>
                </div>
              )}
            </form>

            <aside className="contact-card">
              <h3>{t.directContactTitle}</h3>
              <p className="contact-hours">{t.directContactHours}</p>
              <ul className="contact-list">
                <li>
                  <strong>WhatsApp / Tel:</strong>{' '}
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                    {DISPLAY_PHONE}
                  </a>
                </li>
                <li>
                  <strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
                <li>
                  <strong>Area:</strong> Torino & prima cintura
                </li>
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>TeasyClean</strong> · {t.footer} · {DISPLAY_PHONE}
        </p>
      </footer>
    <ComunidadTeasyClean/>
    </div>
  );


}