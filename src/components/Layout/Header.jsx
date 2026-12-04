'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGlobe } from "react-icons/fa";
import { GiDervishSwords } from "react-icons/gi";
import { useLanguageContext } from '../../hooks/useLanguageContext'

export const Header = () => {
    const pathname = usePathname()
    const { locale, toggleLanguage, t } = useLanguageContext()

    return (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top py-0" style={navStyle}>
            <div className="container">
                {/* Logo cu accent auriu */}
                <Link className="navbar-brand d-flex align-items-center gap-2 py-3" href="/">
                    <GiDervishSwords style={{ color: '#c8a84b', fontSize: '1.8rem' }} />
                    <span style={logoTextStyle}>NEXUS <span style={{ color: '#c8a84b' }}>GUIDE</span></span>
                </Link>

                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-4">
                        {['learn', 'champions', 'items', 'runes'].map((item) => {
                            const href = item === 'learn' ? '/' : `/${item}`
                            const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
                            return (
                                <li className="nav-item" key={item}>
                                    <Link
                                        className={`nav-link fw-bold text-uppercase position-relative lol-nav-link ${isActive ? 'active-link' : ''}`}
                                        href={href}
                                        aria-current={pathname === href ? "page" : undefined}
                                        style={navLinkStyle}
                                    >
                                        {t(`nav_${item}`)}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                    
                    <div className="d-flex align-items-center gap-4">
                        {/* Language Selector Stilizat */}
                        <div className="d-flex align-items-center bg-black border border-gold-subtle px-3 py-1" style={{ height: '32px' }}>
                            <FaGlobe className="me-2" size={10} style={{ color: '#c8a84b' }} />
                            <button 
                                className={`btn-lang ${locale === 'en' ? 'active-lang' : ''}`}
                                onClick={() => toggleLanguage('en')}
                            >EN</button>
                            <span className="mx-2 opacity-25" style={{ color: '#c8a84b' }}>|</span>
                            <button 
                                className={`btn-lang ${locale === 'ro' ? 'active-lang' : ''}`}
                                onClick={() => toggleLanguage('ro')}
                            >RO</button>
                            <span className="mx-2 opacity-25" style={{ color: '#c8a84b' }}>|</span>
                            <button 
                                className={`btn-lang ${locale === 'ru' ? 'active-lang' : ''}`}
                                onClick={() => toggleLanguage('ru')}
                            >RU</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stiluri injectate pentru efecte avansate */}
            <style dangerouslySetInnerHTML={{ __html: `
                .lol-nav-link { 
                    font-size: 0.8rem; letter-spacing: 2px; color: #a0a0a0 !important; 
                    transition: all 0.3s ease; 
                }
                .lol-nav-link:hover, .active-link { color: #f0e6d2 !important; }
                .active-link::after {
                    content: ''; position: absolute; bottom: 0; left: 0; width: 100%;
                    height: 2px; background: #c8a84b; box-shadow: 0 0 10px #c8a84b;
                }
                .btn-lang { 
                    background: transparent; border: none; font-size: 10px; 
                    font-weight: 800; color: #555; padding: 0; transition: 0.3s;
                }
                .active-lang { color: #c8a84b; }
                .border-gold-subtle { border: 1px solid rgba(200, 168, 75, 0.3) !important; }
            `}} />
        </nav>
    );
};

const navStyle = {
    background: 'rgba(1, 10, 19, 0.95)',
    borderBottom: '1px solid #c8a84b4d',
    backdropFilter: 'blur(10px)',
    zIndex: 1050
};

const logoTextStyle = {
    fontSize: '1.2rem',
    fontWeight: '900',
    letterSpacing: '3px',
    fontStyle: 'italic',
    color: '#f0e6d2'
};

const navLinkStyle = {
    padding: '25px 0'
};
