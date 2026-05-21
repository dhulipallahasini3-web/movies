 var m=document.getElementById("fe");     
    fetch("http://localhost:3000/movies").then(res=>res.json()).
then(data=>{console.log(data);
    data.forEach(function(movies){
        var j=document.createElement("div");      
        var c= document.createElement("img");
         c.src=movies.image;
         j.appendChild(c);
         var h=document.createElement("h1");
         h.innerText=movies.title;
         h.style.fontSize="20PX";
          h.style.color="lightblue";
         j.style.border="1px solid black";
         j.style.borderRadius="5px";
         j.style.width="200px";
         j.style.marginTop="90px";
         j.style.marginLeft="20px";
         m.style.display="flex";
         m.style.flexWrap="wrap";
         m.style.justifyContent="space-around";
         m.style.marginTop="200px";
         m.style.width="170%";
       j.appendChild(c);
          j.appendChild(h);
         m.appendChild(j);
    })
    

})
