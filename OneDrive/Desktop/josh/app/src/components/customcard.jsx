import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function CustomCard(props) {
  return (
   
    <Card 
     bg={'warning'.toLowerCase()}
          key={"warning"}
          text={"warning".toLowerCase() === 'light' ? 'dark' : 'white'}
          style={{ height:"30rem"}}
          className="mb-2 w-25"
    >
      <Card.Img variant="top" src={props.product.image} style={{ width: '20rem' }} />
      <Card.Body>
        <Card.Title>{props.product.title}</Card.Title>
        <Card.Text>
          {props.product.description.slice(0,50)}
        </Card.Text>
        <Button variant="warning">{props.product.price}</Button>
      </Card.Body>
    </Card>
  );
}

export default CustomCard;