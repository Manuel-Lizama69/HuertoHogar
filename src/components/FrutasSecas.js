import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

const productos = [
  { id: 1, nombre: 'Mix Frutos Secos', precio: 5990, img: '/assets/images/frutos-secos.jpg' },
  { id: 2, nombre: 'Almendras 250g', precio: 4990, img: '/assets/images/frutos-secos.jpg' },
  { id: 3, nombre: 'Nueces 200g', precio: 6990, img: '/assets/images/frutos-secos.jpg' },
  { id: 4, nombre: 'Castañas 300g', precio: 5490, img: '/assets/images/frutos-secos.jpg' },
];

function formatPrice(num) {
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(num);
}

export default function FrutasSecas() {
  return (
    <section className="my-4">
      <Container>
        <h2 className="mb-3">Frutas secas</h2>
        <Row className="g-3">
          {productos.map(p => (
            <Col key={p.id} xs={12} sm={6} md={3}>
              <Card className="h-100">
                <Card.Img variant="top" src={p.img} style={{ objectFit: 'cover', height: 160 }} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{p.nombre}</Card.Title>
                  <div className="mb-2 text-muted">{formatPrice(p.precio)}</div>
                  <Button variant="success" className="mt-auto">Añadir al carrito</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
