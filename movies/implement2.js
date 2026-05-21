var l= document.getElementById("fb");
var k=document.createElement("button");
k.setAttribute("class","btn");
k.innerText="TOLLYWOOD";
l.appendChild(k);
var b=document.createElement("button");
b.innerText="BOLLYWOOD";
b.setAttribute("class","btn");
l.appendChild(b);
var g=document.createElement("button");
g.innerText="KOLLYWOOD";
g.setAttribute("class","btn");
l.appendChild(g);
var x=document.createElement("button");
x.innerText="HOLLYWOOD";
x.setAttribute("class","btn");
l.appendChild(x);
 var m =document.getElementById("ft");
k.addEventListener("click",function(){
    r.innerText="";
    z.innerText="";
     za.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.language.toLowerCase()==="telugu"){
            var j=document.createElement("div");
            var t=document.createElement("img");
            t.src=movies.image;
        j.appendChild(t);
         var d=document.createElement("h1");
         d.innerText=movies.title;
         d.style.color="red";
         j.appendChild(d);
          j.style.border="3px solid purple";
         j.style.borderRadius="5px";
         j.style.width="250px";
         t.style.width="250px";
         t.style.height="300px";
         m.style.gap="25px";
         m.style.display="flex";
         m.style.flexWrap="wrap";
         m.style.justifyContent="space-around";
         m.style.marginTop="10px";
         m.appendChild(j);
        }
            
        });
        
    });
    
});
 
var r=document.getElementById("f2");
b.addEventListener("click",function(){
    z.innerText="";
    m.innerText="";
     za.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.language.toLowerCase()==="hindi"){
            var n=document.createElement("div");
            var h=document.createElement("img");
        h.src=movies.image;
        var a=document.createElement("h1");
        a.innerText=movies.title;
        a.style.color="red";
        n.style.border="3px solid purple";
         n.style.borderRadius="5px";
         n.style.width="250px";
         h.style.width="250px";
         h.style.height="250px";
         r.style.gap="25px";
         r.style.display="flex";
         r.style.flexWrap="wrap";
         r.style.justifyContent="space-around";
        r.style.marginTop="10px";
         r.style.backgroundColor="black";
        n.appendChild(h);
        n.appendChild(a);
        r.appendChild(n);
        }
        
        })
});

});

var z=document.getElementById("f3");
g.addEventListener("click",function(){
    r.innerText="";
    m.innerText="";
    za.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.language.toLowerCase()==="tamil"){
            var v=document.createElement("div");
            var s=document.createElement("img");
        s.src=movies.image;
        var w=document.createElement("h1");
        w.innerText=movies.title;
        w.style.color="red";
        v.style.border="3px solid purple";
         v.style.borderRadius="5px";
         v.style.width="250px";
         s.style.width="250px";
         s.style.height="250px";
         z.style.gap="25px";
         z.style.display="flex";
         z.style.flexWrap="wrap";
         z.style.justifyContent="space-around";
        z.style.marginTop="10px";
         z.style.backgroundColor="black";
        v.appendChild(s);
        v.appendChild(w);
        z.appendChild(v);
        
        }
        
        })
        
});
 
});
var za=document.getElementById("f5");
x.addEventListener("click",function(){
    r.innerText="";
    m.innerText="";
    z.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.language.toLowerCase()==="english"){
            var va=document.createElement("div");
            var sa=document.createElement("img");
        sa.src=movies.image;
        var wa=document.createElement("h1");
        wa.innerText=movies.title;
        wa.style.color="red";
        va.style.border="3px solid purple";
         va.style.borderRadius="5px";
         va.style.width="250px";
         sa.style.width="250px";
         sa.style.height="250px";
         za.style.gap="25px";
         za.style.display="flex";
         za.style.flexWrap="wrap";
         za.style.justifyContent="space-around";
        za.style.marginTop="10px";
         za.style.backgroundColor="black";
        va.appendChild(sa);
        va.appendChild(wa);
        za.appendChild(va);
        
        }
        
        })
        
});
 
});

