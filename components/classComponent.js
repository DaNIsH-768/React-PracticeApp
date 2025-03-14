import React from "react";

class Demo extends React.Component {
  // props are the values passed on to the component
  constructor(props) {
    super(props);

    // this is how you create state variables
    this.state = {
      count: 0,
    };
  }

  //Component lifecycle methods

  // Gets called after the component is rendered on the page
  componentDidMount() {}

  // Gets called if a prop is updated
  componentDidUpdate(prevProps, prevState, snapshot) {}

  // Gets called if the component is unmounted from the page
  componentWillUnmount() {}

  render() {
    const { count } = this.state;
    const { name } = this.props;

    return (
      <div className={"user-card"}>
        <h3>Count: {count}</h3>
        <button
          onClick={() => {
            // this is how we update state variables
            this.setState({ count: count + 1 });
          }}
        >
          Update count
        </button>
        <h3>Name: {name}</h3>
        <h3>Age: 000</h3>
        <h3>Role: ...</h3>
      </div>
    );
  }
}

export default Demo;
