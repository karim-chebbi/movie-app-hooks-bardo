import React from 'react'
import { Container, Navbar } from 'react-bootstrap';

const Navigation = () => {
  return (
    <Navbar className="bg-dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Movie App Hooks</Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default Navigation