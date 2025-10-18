import React, { Component } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import News from "./components/News";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  apiKey = process.env.REACT_APP_API_KEY
  state = {
    progress: 0,
  };
  setProgress = (progress) => {
    this.setState({progress:progress})
  };
  render() {
    return (
      <>
        <Navbar />
        <LoadingBar color="#8d0707ff" progress={this.state.progress} height={3} />
        <Routes>
          <Route path="/" element={<Home setProgress={this.setProgress}/>}></Route>
          <Route path="/general" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="general" category={"general"} />}></Route>
          <Route path="/health" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="health" category={"health"} />}></Route>
          <Route path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="sports" category={"sports"} />}></Route>
          <Route path="/entertainment" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="entertainment" category={"entertainment"} />}></Route>
          <Route path="/technology" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="technology" category={"technology"} />}></Route>
          <Route path="/business" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="business" category={"business"} />}></Route>
          <Route path="/science" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="science" category={"science"} />}></Route>
          <Route path="/about" element={<About setProgress={this.setProgress} />}></Route>
          <Route path="*" element={<h1 style={{ display:"flex", justifyContent:"center",alignSelf:"center", fontSize: "30px" }}>404 Not Found</h1>} />
        </Routes>
      </>
    );
  }
}
