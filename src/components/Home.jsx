import React, { Component } from 'react'
import img from './Capture.PNG'
export default class Home extends Component {
  constructor(){
    super()
    document.title = "News Monkey"
  }

  componentDidMount=()=> {
    setTimeout(() => {
      this.props.setProgress(10);
      
    }, 200);
    setTimeout(() => {
      this.props.setProgress(30);
    }, 400);
    setTimeout(() => {
      this.props.setProgress(50);
    }, 500);
    setTimeout(() => {
      this.props.setProgress(80);
    },700);
    setTimeout(() => {
      this.props.setProgress(100);
    }, 800);
  }
  render() {
    return (

      <div className='my-5 container'>
        <h1 style={{textAlign: "center"}}>Welcome! <br /> News Monkey - Social App</h1>
        <div style={{display:"flex",alignItems:"center",margin:"30px 0px 0px 0px", }}>
        <p>Stay informed with the latest updates from across the United States with our React-powered news app. Designed for speed and simplicity,
           our platform delivers a wide range of current news—politics, tech, business, sports, and more—all in one place.<br />Whether you're catching
            up on headlines during your commute or diving deep into trending stories, our app ensures a smooth and reliable experience. With a clean
             interface and real-time updates, you get the news that matters—when it matters.</p>
        <img src={img} alt="news" style={{height:"350px", width:"auto"}}/>
        </div>
      </div>
    )
  }
}
