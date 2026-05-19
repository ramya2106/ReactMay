import {Component} from 'react';

class Timer extends Component {
    constructor(){
        super();
        this.state = {
            count:0,
            color: "pink"
        }
    }

    // componentDidMount(){
    //     console.log("Component Mounted")
    //     this.timer = setInterval(()=>{
    //         console.log("Timer Running")
    //         this.setState({
    //             count: this.state.count + 1
    //         });
    //     }, 1000)
    // }

    // componentWillUnmount(){
    //     console.log("Component Unmounted");
    //     clearInterval(this.timer)
    // }
    changeColor =()=> {
        this.setState({
            color: "lightBlue"
        })
    }
    componentDidMount(){
        console.log("Color Update");
        document.body.style.backgroundColor = this.state.color
    }
    componentDidUpdate(){
        console.log("Color Update");
        document.body.style.backgroundColor = this.state.color
    }
    render(){
        return(
            <>
                <h2>Timer: {this.state.count}</h2>
                <h2>Background color: {this.state.color}</h2>
                <button onClick={this.changeColor}>Change Color</button>
            </>
        )
    }
}

export default Timer;