import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function NavbarPrincipal() {
  console.log('Componente montado');
  const [showSearchMobile, setShowSearchMobile] = useState(false);

  return (
    <div>
      <div className="d-none d-lg-block nav-top-arriba text-white" style={{ backgroundColor: '#02b14c' }}>
        <div className="container">
          <div className="row ">
            <div className="col-6 col-lg-3" style={{ whiteSpace: 'nowrap' }}>
              <i className="fas fa-headset" aria-hidden="true"></i> 22 6843969 / +569 58477076
            </div>
            <div className="d-none d-lg-block col-lg-7 text-center">
              <i className="fas fa-truck" aria-hidden="true"></i> Despacho gratis por compras desde $30.000 en la R.M.
            </div>
            <div className="col-6 col-lg-2 text-end nav-top-micuenta">
              <i className="fas fa-user" aria-hidden="true"></i> <a href="#">Mi cuenta</a>
            </div>
          </div>
        </div>
      </div>

      <Navbar expand="lg" className="text-white position-relative" style={{ backgroundColor: '#038549', zIndex: 1050 }}>
        <Container className="d-flex align-items-center position-relative">
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="me-2" />
          <Navbar.Brand href="#home" className="d-flex align-items-center"> 
            <img src="/assets/images/logo-huertohogar.png" alt="Huerto Hogar" style={{ height: '70px' }} />
          </Navbar.Brand>
          <Button 
            variant="link" 
            className="d-lg-none text-white p-0 ms-2"
            onClick={() => setShowSearchMobile(!showSearchMobile)}
          >
            <i className="fas fa-search fs-5"></i>
          </Button>
          <div className="search-container position-static" style={{ zIndex: 1051 }}>
            <Form className={`d-flex ${showSearchMobile ? 'mobile-search position-absolute top-100 start-0 w-100 bg-success p-3 shadow' : 'd-none d-lg-flex ms-3'}`}
                 style={{ zIndex: 1051 }}>
              <Form.Control 
                type="search" 
                placeholder="Busca Productos..." 
                className="me-2" 
                aria-label="Buscar"
                style={{ maxWidth: showSearchMobile ? '100%' : '300px' }}
              />
              <Button 
                variant="outline-light" 
                type="submit"
                onClick={() => setShowSearchMobile(false)}
              >
                Buscar
              </Button>
              {showSearchMobile && (
                <Button 
                  variant="link" 
                  className="text-white position-absolute end-0 top-0 mt-2 me-2"
                  onClick={() => setShowSearchMobile(false)}
                >
                  <i className="fas fa-times"></i>
                </Button>
              )}
            </Form>
          </div>

          <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto d-lg-none">
                <Nav.Link href="#home" className="text-white">Inicio</Nav.Link>
                <Nav.Link href="#link" className="text-white">Productos</Nav.Link>
                <Nav.Link href="#link" className="text-white">Nosotros</Nav.Link>
                <Nav.Link href="#link" className="text-white">Blogs</Nav.Link>
                <Nav.Link href="#link" className="text-white">Contacto</Nav.Link>
              </Nav>
            </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="d-none d-lg-block" style={{ backgroundColor: '#02b14c' }}>
        <Container>
          <Nav className="py-2 align-items-center justify-content-center">
            <Nav.Item>
              <Nav.Link href="#home" className="text-white">Inicio</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#link" className="text-white">Productos</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#link" className="text-white">Nosotros</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#link" className="text-white">Blogs</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#link" className="text-white">Contacto</Nav.Link>
            </Nav.Item>
          </Nav>
        </Container>
      </div>
    </div >
  );
}

export default NavbarPrincipal;