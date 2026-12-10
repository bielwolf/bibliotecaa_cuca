import { useEffect, useRef, useState } from "react";
import { Facebook, Instagram } from "lucide-react";

const contact = {
  department: "SECRETARIA MUNICIPAL DA JUVENTUDE",
  address: "Rua Israel Bezerra, 570, Dionísio Torres",
  hours: "Horário de atendimento: 08h às 12h e 13h às 17h",
  phone: "(85) 2018-0138",
  phoneHref: "tel:+558520180138",
};

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/PrefeituradeFortaleza/",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/prefeiturafortaleza/",
    Icon: Instagram,
  },
];

export function Footer() {
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const logo = logoRef.current;
    if (logo?.complete && logo.naturalWidth === 0) setLogoUnavailable(true);
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand" role="img" aria-label="Prefeitura de Fortaleza — Juventude">
            {logoUnavailable ? (
              <span className="footer-brand-fallback" aria-hidden="true">
                <strong>Fortaleza</strong>
                <small>PREFEITURA</small>
                <span>Juventude</span>
              </span>
            ) : (
              <img
                ref={logoRef}
                src="/imagens/rodape-marca.png"
                alt=""
                aria-hidden="true"
                onError={() => setLogoUnavailable(true)}
              />
            )}
          </div>

          <section className="footer-contact" aria-labelledby="footer-contact-title">
            <h2 className="footer-heading" id="footer-contact-title">
              CONTATO
            </h2>
            <p className="footer-department">{contact.department}</p>
            <address>{contact.address}</address>
            <p>{contact.hours}</p>
            <a href={contact.phoneHref}>Telefone: {contact.phone}</a>
          </section>

          <nav className="footer-social" aria-labelledby="footer-social-title">
            <h2 className="footer-heading" id="footer-social-title">
              REDES SOCIAIS
            </h2>
            <ul className="footer-social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="footer-copyright">
          © Prefeitura de Fortaleza 2019–2026 · Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
