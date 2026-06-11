import Image from "next/image";
import Link from "next/link";

const menuItems = [
  {
    title: "Peixe Grelhado",
    description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.",
    image: "/Mar/Mar-PeixeGrelhado.png",
    accent: "#ff5722",
  },
  {
    title: "Camarão à la Plancha",
    description: "Camarão suculento grelhado com alho e azeite português.",
    image: "/Mar/Mar-CamaraoNaMoranga.png",
    accent: "#00bcd4",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden hero">
      <div className="hero-overlay" />

      <div className="container mx-auto relative z-10 px-6 py-8">
        <header className="header-container">
          <div className="logo-row">
            <Image
              src="/LogoCoral.png"
              alt="Coral Food logo"
              width={56}
              height={56}
              priority
            />
            <span className="logo-text">Coral Food</span>
          </div>

          <nav className="nav-links">
            <Link href="/">Início</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/mensagem">Contato</Link>
            <Link href="/login">Login</Link>
            <Link href="/vericacao" className="btn btn-primary">Administração</Link>
          </nav>
        </header>

        <section className="hero-content">
          <span className="accent-bar" />
          <h1 className="hero-title">
            Fresco. <span className="hero-title-secondary">Saudável.</span> Irresistível.
          </h1>
          <p className="hero-copy">
            Descubra os sabores do oceano no coração da cidade. Marisco fresco, pratos autênticos e uma experiência única.
          </p>

          <div className="hero-actions">
            <Link href="/menu" className="btn btn-primary">
              Ver Menu
            </Link>
            <Link href="/reservas" className="btn btn-secondary">
              Reservar mesa
            </Link>
          </div>
        </section>

        <section className="menu-cards-section">
          <div className="card-grid">
            {menuItems.map((item) => (
              <article key={item.title} className="menu-card">
                <div className="card-image-wrapper">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={540}
                    height={360}
                    className="card-image"
                  />
                </div>
                <div className="card-body">
                  <h2 className="card-title" style={{ color: item.accent }}>
                    {item.title}
                  </h2>
                  <p className="card-text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
