import {Component} from 'react';

class User extends Component {
    constructor(props){
        super(props);
        console.log("1.Constructor Called");
        this.state = {
            name: "Ramya"
        }
    }

    static getDerivedStateFromProps(props,state){
        console.log("2.getDerivedStateFromProps called");
        return null;
    }

    componentDidMount(){
        console.log("4.componentDidMount Called");

    }
    handleChange = ()=>{
        this.setState({
            name: "Ramya Sankar"
        })
    }
    render(){
        console.log("3. Render called")
        return(
            <>
                <h1>Mounting Phase Example</h1>
                <h2>Name: {this.state.name}</h2>
                <button onClick={this.handleChange}>Click Me!</button>
            </>
        )
    }
}

export default User