import {Component} from 'react';

class StudentProfile extends Component{
    constructor(props){
        super(props);
        console.log("Constructor is called");
        this.state = {
            name: "",
            age: "",
            email:"",
            course: "React Js",
            loading: true
        }
    }

    static getDerivedStateFromProps(props,state){
        console.log("getDerivedStateFromProps called");
        if(props.studentName === "Ramya"){
            return {
                name: props.studentName,
              
            }
        }
        return null;
    }

    componentDidMount(){
        console.log("componentDidMount is called");
        fetch("https://jsonplaceholder.typicode.com/users/2")
        .then((response)=>response.json())
        .then((data)=>{
            this.setState({
                name: data.name,
                age: 29,
                email: data.email,
                loading: false
            })
        })
    }

    componentDidUpdate(prevProps, prevState){
        console.log("component update is called",prevProps,prevState)
        if(prevState.course !== this.state.course) {
            console.log("Course updated");
        }
        if(prevState.name !== this.state.name){
            console.log("Student NAme updated");
        }
    }

    changeCourse = () => {
        this.setState({
            course: "Full Stack Development"
        })
    }

    render(){
        console.log("render is called");
        return(
            <>
                <h3>Student Profile</h3>
                {
                    this.state.loading ? (<h3>Loading...</h3>) :
                    (
                        <>
                            <p>Name: {this.state.name}</p>
                            <p>Age: {this.state.age}</p>
                            <p>Email: {this.state.email}</p>
                            <p>Course: {this.state.course}</p>
                            <button onClick={this.changeCourse}>Change Course</button>
                        </>
                    )
                }
            </>
        )
    }
}

export default StudentProfile