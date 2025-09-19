const APIURL ="https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH ="https://image.tmdb.org/t/p/w1280";
const SEARCHAPI ="https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

const searchResults=document.querySelector(".search-results");
const searchInput=document.querySelector(".search-movie-form");
const searchText=document.getElementById("input-search");

 const search= async(api)=>{
    const response=await fetch(api);
    const data= await response.json();
    const results=data.results;
    console.log(results);
    showMovies(results);
    
}


function showMovies(results){

   searchResults.innerHTML="";

   results.forEach((result) => {
    const imagePath=result.poster_path===null ? "img/image-missing.png":IMGPATH+result.poster_path;

    const searchResult=document.createElement('div');
    searchResult.classList.add("search-result");

   searchResult.innerHTML=`<img src="${imagePath}"
       alt="${result.title}">
   <div class="details">

       <div class="head">
           <h1 id="title">${result.title}</h1>
           <h3 id="rate">Rate:${result.vote_average}</h3>
       </div>
       <div class="overview">
           <h4>Overview:</h4>
           <p>${result.overview }</p>
       </div> ` 
       searchResults.appendChild(searchResult);
   });
}
search(APIURL);
searchInput.addEventListener('keydown',(evt)=>{
    if(evt.target.value!=null){
        search(SEARCHAPI+evt.target.value);
    }
    else{
        search(APIURL);
    }
});

