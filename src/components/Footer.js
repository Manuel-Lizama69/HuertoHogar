import React from 'react';

function FooterPrincipal() {
    console.log('Componente FooterPrincipal montado');
    return (
        <div className="mt-5">
            <div className='row py-4' style={{ backgroundColor: '#02b14c' }}>
                <div className="site-footer mt-4">
                    <div className="container">
                        <div className="row text-white">
                            <div className="col-md-3 col-lg-2">
                                <h3>Información</h3>
                                <ul>
                                    <li><a href="/despacho" className="text-white">Despachos</a></li>
                                    <li><a href="/terminos-y-condiciones" className="text-white">Términos y condiciones</a></li>
                                    <li><a href="/metodos-de-pago" className="text-white">Métodos de pago</a></li>
                                </ul>
                            </div>
                            <div className="col-md-3 col-lg-2 mt-4 mt-md-0">
                                <h3>Nosotros</h3>
                                <ul>
                                    <li><a href="/nosotros" className="text-white">Nuestra empresa</a></li>
                                </ul>
                            </div>
                            <div className="col-md-3 col-lg-2 mt-4 mt-md-0">
                                <h3>Ayuda</h3>
                                <ul>
                                    <li><a href="/como-comprar" className="text-white">Cómo comprar</a></li>
                                    <li><a href="/ayuda" className="text-white">Problemas con el sitio</a></li>
                                    <li><a href="/mi-cuenta" className="text-white">Mi cuenta</a></li>
                                </ul>
                            </div>
                            <div className="col-md-12 col-lg-6 text-end telefono">
                                <a href="tel:+56226843969" className="text-white"><h3><i className="fas fa-phone"></i> 22 6843969</h3></a><br />
                                <a href="tel:+56958477076" className="text-white"><h3><i className="fas fa-mobile-alt"></i> +569 58477076</h3></a><br />
                                <a href="mailto:contacto@huertohogar.cl" className="text-white">contacto@huertohogar.cl</a>
                            </div>

                            <div className="col-12 text-center mt-3">
                                <small className="text-white" style={{ fontWeight: 300 }}>
                                    Copyright 2025 © - HuertoHogar Alimentos <sup>®</sup>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FooterPrincipal;