import { Component } from "react";
import { Link } from "react-router-dom";

class Counter extends Component {
    state = {count: 0,error:true};


    componentDidMount = async()=> {
    const data = await fetch("https://jsonplaceholder.typicode.com/posts")
    const json = await data.json();
    console.log(json);
    }

    clicked = () => {
        this.setState(prev=>({error: !prev.error}));
    }
    increase = () =>{
        this.setState(prev=>({count:prev.count+1}))
    }

    decrease = () =>{
        this.setState(p=>({count:p.count-1}))
    }

    reset = () =>{
        this.setState({count: 0})
    }

    render(){
        console.log("rendered");
        const {count,error} = this.state;
        return(
            <>
            <h2>Count: {count}</h2>
            <button onClick={this.increase}>increase</button>
            <button onClick={this.decrease}>decrease</button>
            <button onClick={this.reset}>reset</button>
            {error ? <p>error orrcured</p>:<p>error</p>}
            <Link to="/"  onClick={this.clicked}>click me</Link>
            </>
        )
    }
}
export default Counter;