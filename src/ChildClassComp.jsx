import {Component} from 'react';

class ChildClassComp extends Component{
    render(){
        return(
            <>
            <p>Count from the parent:{this.props.count}</p>
            </>
        )
    }
}

export default ChildClassComp