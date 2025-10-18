import React, { Component } from 'react'
import png from './about.png'
import './about.css'

export default class About extends Component {
  constructor(){
    super()
    document.title = "About - News Monkey"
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
      <div  >
        <div className="container my-5" style={{width:"80%", margin:"0px auto",display:"flex",alignItems:"center", }}>
          <img src={png} alt="about" style={{height:"50vh"}}/>
          <div>
            <h2 style={{fontFamily:"monospace"}}>Hi, I'm Hasan</h2>
            <p>
              I'm a React developer passionate about building responsive, dynamic, and user-friendly web applications. I focus on crafting clean, efficient front-end architectures using modern JavaScript tools and frameworks like React, Node.js, and MongoDB. Alongside my development work, I’m currently completing my graduation, continuously learning and improving my skills to create better digital experiences.
            </p>
            <div style={{display:"flex",justifyContent:"center",}}>
            <a href='https://www.linkedin.com/in/muhammad-hasan-670280341/' target='_blank' rel='noreferrer' type="button" className="btn btn-secondary rounded-5" style={{width:"25%",margin:"0px auto"}}>Get in Touch &nbsp;&nbsp;<i className="fa-solid fa-paper-plane" style={{color: "#ffffff"}}> </i></a>
            </div>
            <p className='links' ><a href="https://www.instagram.com/hu_forge_/" target='_blank' rel='noreferrer'><i className="fa-brands fa-instagram" ></i></a><a href="https://www.facebook.com/HuForge27" target='_blank' rel='noreferrer' ><i className="fa-brands fa-facebook" ></i></a><a href="https://x.com/HU_Lifts" target='_blank' rel='noreferrer'><i className="fa-brands fa-x-twitter" ></i></a><a href="https://github.com/hasan45235" target='_blank' rel='noreferrer' ><i class="fa-brands fa-github"></i></a></p>
          </div>
        </div>
      </div>
    )
  }
}
