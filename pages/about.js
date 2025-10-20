import { Container, Row, Col, Card } from "react-bootstrap";

export default function About() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">About Me</h2>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow p-4">
            <p>
              Saya adalah web developer yang suka membuat situs web yang ramping dan responsif.
              Saya suka bekerja dengan framework modern seperti Next.js dan Bootstrap untuk membentuk ide-ide menjadi kenyataan.
            </p>
            <p>
              <strong>Skills:</strong> HTML, CSS, JavaScript, React, Next.js, Bootstrap
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
