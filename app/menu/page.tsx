"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./module.css";

const menuItems = [
  { category: "Entradas", name: "Lula Frita Crocante", description: "Ameijoas-de-água-doce à moda da casa.", price: "14,00€", image: "/Entrada/Entrada-LulaFritaCrocante.png" },
  { category: "Entradas", name: "Camarão ao Alho", description: "Camarão salteado com alho fino e suculento.", price: "15,50€", image: "/Entrada/Entrada-CamaraoAoAlho.png" },
  { category: "Entradas", name: "Ostras Frescas", description: "Ostras frescas da região.", price: "15,50€", image: "/Entrada/Entrada-OstrasFrescas.png" },
  { category: "Entradas", name: "Tartar de Atum", description: "Carapaus fritos crocantes e apetitosos.", price: "13,00€", image: "/Entrada/Entrada-TartarDeAtum.png" },
  { category: "Grelhados", name: "Cauda De Lagosta", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "22,00€", image: "/Grelhados/Grelhados-CaudaDeLagosta.png" },
  { category: "Grelhados", name: "Grelhado Misto", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "18,00€", image: "/Grelhados/Grelhados-GrelhadoMisto.png" },
  { category: "Grelhados", name: "Polvo Grelhado", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "16,00€", image: "/Grelhados/Grelhados-PolvoGrelhado.png" },
  { category: "Mar", name: "Arroz De Frutos Do Mar", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "14,00€", image: "/Mar/Mar-ArrozDeFrutosDoMar.png" },
  { category: "Mar", name: "Camarão na Moranga", description: "Camarão suculento grelhado com alho e azeite português.", price: "15,50€", image: "/Mar/Mar-CamaraoNaMoranga.png" },
  { category: "Mar", name: "Moqueca de Peixe", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "15,50€", image: "/Mar/Mar-MoquecaDePeixe.png" },
  { category: "Mar", name: "Peixe Grelhado", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "13,00€", image: "/Mar/Mar-PeixeGrelhado.png" },
  { category: "Mar", name: "Salmão Grelhado", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "14,00€", image: "/Mar/Mar-SalmaoGrelhado.png" },
  { category: "Massas", name: "Espaguete Com Frutos Do Mar", description: "Fresco do dia, grelhado na perfeição com limão e ervas aromáticas.", price: "14,00€", image: "/Massas/Massa-EspagueteComFrutosDoMar.png" },
  { category: "Massas", name: "Fettuccine Ao Molho Branco Com Salmão", description: "Fettuccine com molho Alfredo e queijo parmesão.", price: "12,00€", image: "/Massas/Massa-FettuccineAoMolhoBrancoComSalmao.png" },
  { category: "Risotos", name: "Risoto De Peixe Com Limão", description: "Linguine com camarão fresco, alho e azeite.", price: "13,50€", image: "/Risotos/Risoto-RisotoDeCamarao.png" },
  { category: "Risotos", name: "Risoto De Camarão", description: "Risoto cremoso com camarão fresco e um toque de limão siciliano.", price: "14,00€", image: "/Risotos/Risoto-RisotoDePeixeComLimao.png" },
  { category: "Saladas", name: "Salada Tropical", description: "Risoto de mariscos frescos, com um toque de açafrão e ervas aromáticas.", price: "15,00€", image: "/Saladas/Salada-SaladaTropical.png" },
  { category: "Saladas", name: "Salada De Camarão", description: "Salada fresca com camarão grelhado, cebola roxa e coentro.", price: "14,00€", image: "/Saladas/Salada-SaladaDeCamarao.png" },
  { category: "Sobremesas", name: "Cheesecake De Frutas Vermelhas", description: "Salada leve com polvo tenro, pimentões coloridos e azeitonas.", price: "13,00€", image: "/Sobremesas/Sobremesas-CheesecakeDeFrutasVermelhas.png" },
  { category: "Sobremesas", name: "Mousse De Maracujá", description: "Mousse de chocolate rica e cremosa, servida com frutas frescas.", price: "12,00€", image: "/Sobremesas/Sobremesas-MousseDeMaracuja.png" },
  { category: "Sobremesas", name: "Petit Gateau", description: "Pudim de leite tradicional, com uma textura suave e um toque de caramelo.", price: "11,00€", image: "/Sobremesas/Sobremesas-PetitGateau.png" },
  { category: "Sopas", name: "Bisque De Lagosta", description: "Tiramisu clássico, com camadas de biscoitos embebidos em café e creme de mascarpone.", price: "12,00€", image: "/Sopas/Sopa-BisqueDeLagosta.png" },
  { category: "Sopas", name: "Caldo De Frutos Do Mar", description: "Sopa tradicional portuguesa feita com couve, batatas e chouriço.", price: "10,00€", image: "/Sopas/Sopa-CaldoDeFrutosDoMar.png" },
];

export default function Menu() {
    const groupedMenuItems = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {} as Record<string, typeof menuItems>);

    const categories = Object.keys(groupedMenuItems);
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const activeCategoryItems = groupedMenuItems[activeCategory] || [];
    const featuredItem = activeCategoryItems[0] || menuItems[0];

    return (
        <main className="relative min-h-screen overflow-hidden">
            <div className="hero-overlay" />

            <div className="container mx-auto relative z-10 px-6 py-8">
                {/* Header */}
                <header className="header-container mb-8">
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

                {/* Menu Content */}
                <div className="menu-container">
                    {/* Left Section */}
                    <section className="menu-featured">
                        <div className="featured-image">
                            <Image
                                src={featuredItem.image}
                                alt={featuredItem.name}
                                width={400}
                                height={400}
                                className="image-featured"
                            />
                        </div>
                        
                        <div className="featured-item">
                            <span className="featured-category">{featuredItem.category}</span>
                            <h2 className="featured-title">O Nosso Menu</h2>
                            <h3 className="featured-name">{featuredItem.name}</h3>
                            <p className="featured-description">{featuredItem.description}</p>
                            <span className="featured-price">{featuredItem.price}</span>
                        </div>
                    </section>

                    {/* Right Section */}
                    <section className="menu-list">
                        <div className="menu-header">
                            <h2 className="menu-title">Menu</h2>
                            <div className="category-tabs">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        className={`tab-button ${category === activeCategory ? "tab-active" : ""}`}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div className="items-list">
                            {activeCategoryItems.map((item, index) => (
                                <div key={index} className="menu-item">
                                    <div className="item-image">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={120}
                                            height={120}
                                            className="image-thumb"
                                        />
                                    </div>
                                    <div className="item-info">
                                        <h4 className="item-name">{item.name}</h4>
                                        <p className="item-description">{item.description}</p>
                                    </div>
                                    <span className="item-price">{item.price}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}