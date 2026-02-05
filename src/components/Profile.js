import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class Profile extends Component {
    // State init
    constructor(props) {
        super(props)
        console.log("State init")
        
        this.state = {
          person: {
            fullName: "Karim Chebbi",
            bio: "Hi im a fullStack developer.",
            imgSrc:
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDR8H0rgV-zmSodkT_erGjzA_VhfWE22Pg7Q&s",
            profession: "Software Engineer"
          },
          count: 0
        };
    }

    componentDidMount() {
        console.log("Component Mounted")

        setInterval(()=> {
            this.setState({count: this.state.count + 1})
        }, 1000)
    }

    componentDidUpdate() {
        console.log("Component updated")
    }

    componentWillUnmount() {
        console.log("Component unmounted")
    }
  render() {
    console.log("Component rendred")
    let {fullName, bio, profession, imgSrc} = this.state.person
    return (
      <>
      <h3 className="text-center">{this.state.count} sec</h3>
        <Card className="container" style={{ width: "18rem" }}>
          <Card.Img variant="top" src={imgSrc} />
          <Card.Body>
            <Card.Title>{fullName}</Card.Title>
            <Card.Text>{profession}</Card.Text>
            <Card.Text>{bio}</Card.Text>
            <Button variant="primary">LinkedIn</Button>
          </Card.Body>
        </Card>
      </>
    );
  }
}
