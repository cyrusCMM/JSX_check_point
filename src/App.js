import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Change this to an empty string ("") to test the other greeting.
const firstName = "Cyrus";

function App() {
  return (
    <Container className="page-container">
      <h1 className="page-title">GOMYCODE Product Card</h1>
      <p className="page-subtitle">React Components and JSX Checkpoint</p>

      <Card className="product-card">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h3 className="greeting">
        Hello, {firstName ? firstName : "there"}!
      </h3>

      {firstName && (
        <img
          className="greeting-image"
          src="/analyst-avatar.svg"
          alt="Friendly analyst illustration"
        />
      )}
    </Container>
  );
}

export default App;
