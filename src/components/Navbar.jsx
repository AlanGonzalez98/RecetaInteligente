import React from 'react';
import { Navbar, Container } from 'react-bootstrap';
import { FaUtensils } from 'react-icons/fa';

const CustomNavbar = () => {
  return (
    <Navbar className="bg-primary-orange shadow-sm" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center gap-2 fs-4">
          <FaUtensils />
          <span>Recetario Inteligente</span>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
