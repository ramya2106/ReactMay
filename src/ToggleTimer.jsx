import {Component} from 'react';
import FunTimer from './FunTimer'
class ToggleTimer extends Component{
    constructor(){
        super();
        this.state = {
            show: true
        }
    }
    toggleComponent = () => {
        this.setState({
            show: !this.state.show
        })
    }
    render(){
        return(
            <>
                <button onClick={this.toggleComponent}>Show/Hide Timer</button>
            {this.state.show && <FunTimer/>}
            </>
        )
    }
}

export default ToggleTimer;