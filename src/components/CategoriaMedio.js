import React from 'react';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';

function CategoriaMedio() {
    console.log('Componente CategoriaMedio montado');
    return (
        <div className="categoria-medio">
            <Container>
                <Row className="mt-3 mb-2 g-3">
                    <Col xs={12} md={3}>
                        <div className="position-relative" style={{ aspectRatio: '1/1' }}>
                            <Image 
                                src="/assets/images/frutos-secos.jpg" 
                                className="rounded w-100 h-100"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="text-center mt-2 ">Frutas Secas</div>
                    </Col>
                    <Col xs={12} md={3}>
                        <div className="position-relative" style={{ aspectRatio: '1/1' }}>
                            <Image 
                                src="/assets/images/verduras-organicas.jpg" 
                                className="rounded w-100 h-100"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="text-center mt-2 ">Verduras Orgánicas</div>
                    </Col>
                    <Col xs={12} md={3}>
                        <div className="position-relative" style={{ aspectRatio: '1/1' }}>
                            <Image 
                                src="/assets/images/productos-organicos.jpg" 
                                className="rounded w-100 h-100"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="text-center mt-2 ">Productos Orgánicos</div>
                    </Col>
                    <Col xs={12} md={3}>
                        <div className="position-relative" style={{ aspectRatio: '1/1' }}>
                            <Image 
                                src="/assets/images/productos-lacteos.jpg" 
                                className="rounded w-100 h-100"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="text-center mt-2 ">Productos Lácteos</div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
export default CategoriaMedio;