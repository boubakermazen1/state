import React, { Component } from 'react'
import Navigation from './components/Navigation';
import { Button } from 'react-bootstrap';
import Profile from './components/Profile';

export default class App extends Component {
  // state init
  constructor(props) {
    super(props)
    this.state = {
      show: false
    }
  }

  // toggle show
  toggle = () => {
    this.setState({show: !this.state.show})
  }

  render() {
    // console.log(this.state.show)
    return (
      <div>
        <Navigation />
        <Button onClick={this.toggle} className="d-block mx-auto my-3">{this.state.show ? "Hide" : "Show"}</Button>
        { this.state.show && <Profile />}
      </div>
    );
  }
}
