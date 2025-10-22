import React from 'react';
import Carousel from 'react-bootstrap/Carousel';


function BannerPrincipal() {
    console.log('Componente BannerPrincipal montado');
    return (
        <Carousel className='mt-2'>
            <Carousel.Item interval={1000}>
                <img src='./assets/images/banner-verduras.jpg ' style={{width: '100%'}} alt="First slide" />
                <Carousel.Caption>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item interval={500}>
                <img src='./assets/images/banner-verduras.jpg ' style={{width: '100%'}} alt="second slide" />
                <Carousel.Caption>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img src='./assets/images/banner-verduras.jpg ' style={{width: '100%'}} alt="third slide" />
                <Carousel.Caption>
                    <h3>Third slide label</h3>
                    <p>
                        Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}
export default BannerPrincipal;