import "./newsItem.css";
import img from "./default-image.jpg";

const  NewsItem = (props) => {
  let defaultDesc = "A description paragraph provides a detailed account of a person, place, thing, or idea, focusing on its characteristics and qualities. It aims to create a vivid mental image for the reader through sensory details and specific language."

    let {title,desc,imageUrl,keyUrl,author,date,source} = props

    const dateTime = (date)=>{
      let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      let updatedDate = new Date(date)
      let day = updatedDate.getDate()
      let month = months[updatedDate.getMonth()]
      let year = updatedDate.getFullYear()
      return `${day} of ${month} : ${year}`
    }

    return (
      <>
        <div className="card border-1" style={{width: "18rem",height:"400px"}}>
          <span className=" badge rounded-pill bg-danger" style={{position: "absolute", top: "10px", right: "5px"}}>{source}</span>
          <img src= {!imageUrl?img:imageUrl} style={{height:"150px",objectFit:"cover"}} className="card-img-top" alt="..."/>
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text my-0">{(!desc?defaultDesc:desc).slice(0,80)}...</p>
            <p className='card-text'><small className='text-muted' style={{fontSize:"10px"}}>By {(!author? "Unknown":author).slice(0,20)} on {dateTime(date)} </small></p>
            <a href={keyUrl} rel='noreferrer' style={{position:'absolute',display:'flex', bottom: "10px", right: "10px"}} target='_blank'  className="btn btn-dark ">Visit</a>
          </div>
        </div>
      </>
    )
  
}

export default NewsItem;