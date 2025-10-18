import React, {useState,useEffect} from 'react'
import NewsItem from './NewsItem'
import Loading from './Loading.jsx'
import InfiniteScroll from 'react-infinite-scroll-component'

const News = (props) => {

  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [totalResult, setTotalResult] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(true);
  
  document.title = "Headlines - News Monkey"
  // document.title = `${capital(props.category)} - News Monkey`
  const capital = (string) =>{
    return string.charAt(0).toUpperCase() + string.slice(1)
  }
  const update = async () => {
    props.setProgress(10)
    setLoading(true)
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${pageSize}`
    // setState({loading:true})
    props.setProgress(30)
    let data = await fetch(url)
    props.setProgress(60)
    let updatedData = await data.json()
    // console.log(updatedData)
    setArticles(updatedData.articles)
    setTotalResult(updatedData.totalResults)
    setLoading(false)
    props.setProgress(100)
    setPage(page + 1)
    
    
  }

  useEffect(() => {
    update();
    // eslint-disable-next-line
  }, [])
  
  
  
  
  const fetchMoreData = async () =>{
      let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${pageSize}`
      setLoading(true)
      let data = await fetch(url)
      let updatedData = await data.json()
      // console.log(updatedData)

      setArticles(articles.concat(updatedData.articles))
      setTotalResult(updatedData.totalResults)
      setLoading(false)
      setPage(page + 1)
      setLoader(updatedData?.articles?.length === 0 ? false : true)
  }
  
    
    return (
      <div className='container' height="100%" style={{margin: "0px auto",width: "80%"}}>
        <h1 className='text-center my-5'>Top {capital(props.category)} Headlines</h1>
        {!loading?"":<Loading/>}
        <InfiniteScroll 
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResult}
        // hasMore={page >= Math.ceil(totalResult /pageSize)}
        loader={loader ?  <Loading/>:"" }
        >
        <div className="container d-flex  gap-3 flex-wrap" style={{overflow: "visible",justifyContent: "center",margin: "40px 0px"}}>
          {articles.map((element)=>{ 
            return(
              <NewsItem title={element.title.slice(0,45)} desc={element.description} imageUrl={element.urlToImage} keyUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
            )
          })}
            
        </div>
        </InfiniteScroll>
        {/* <div className="container my-3 d-flex justify-content-between">
          <button disabled={state.page<=1} type="button" className="btn btn-dark" onClick={handlePrevClick}>&larr; Previous</button>
          <button disabled={state.page >= Math.ceil(state.totalResult / state.pageSize)} type="button" className="btn btn-dark" onClick={handleNextClick}>Next &rarr;</button>
        </div> */}
      </div>
    )
  
}

export default News;