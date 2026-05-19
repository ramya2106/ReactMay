import {Component} from 'react';
import ChildClassComp from './ChildClassComp';
class ClassCounter extends Component {
    constructor(props){
       super(props);
       this.state ={
        count: 0
       }
    }
    increment = ()=>{
        this.setState({
            count: this.state.count + 1
        })
    }
    render(){
        return(
            <>
            <h1>Counter App</h1>
            <p>Count:{this.state.count}</p>
            <button onClick={this.increment}>Increment</button>
            <ChildClassComp count={this.state.count}/>
            </>
        )
    }
}

export default ClassCounter