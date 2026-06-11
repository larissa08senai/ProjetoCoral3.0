import Image from "next/image";
import Link from "next/link";
import "./module.css";

export default function Sobre() {
    return (
        <main className="relative min-h-screen overflow-hidden">
            <div className="hero-overlay" />

            <div className="container mx-auto relative z-10 px-6 py-8">
                {/* Header */}
                <header className="header-container mb-16">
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
                    </nav>

                    <Link href="/reservas" className="btn btn-primary">
                        Reservar Mesa
                    </Link>
                </header>

                {/* Main Content */}
                <section className="about-hero">
                    <div className="about-content">
                        <span className="about-subtitle">A NOSSA CASA</span>
                        <h1 className="about-title">Coral Food</h1>
                        
                        <p className="about-description">
                            Bem-vindo ao Coral Food, o seu destino para viver a melhor culinária. Cada prato é uma celebração dos melhores sabores do oceano, com qualidade portuguesa e técnica de excelência. Cada prato é uma celebração dos melhores sabores do oceano.
                        </p>

                        <div className="about-features">
                            <div className="feature-item">
                                <span className="feature-number">+20</span>
                                <span className="feature-label">Anos de Tradição</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-number">+50</span>
                                <span className="feature-label">Pratos Exclusivos</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-number">+2</span>
                                <span className="feature-label">Localidades</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-images">
                        <div className="logo-brand">
                            <Image
                                src="/LogoCoral.png"
                                alt="Coral Food brand"
                                width={200}
                                height={200}
                                className="brand-logo"
                            />
                            <h2 className="brand-text">CORAL FOOD</h2>
                            <p className="brand-subtitle">SEAFOOD & MORE</p>
                        </div>

                        <div className="image-gallery">
                            <Image
                                src="/Mar/Mar-PeixeGrelhado.png"
                                alt="Peixe Grelhado"
                                width={250}
                                height={250}
                                className="gallery-image"
                            />
                            <Image
                                src="/Mar/Mar-CamaraoNaMoranga.png"
                                alt="Camarão"
                                width={250}
                                height={250}
                                className="gallery-image"
                            />
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}