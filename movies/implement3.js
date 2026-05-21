var l= document.getElementById("foo");
var k=document.createElement("button");
k.setAttribute("class","btn1");
k.innerText="COMEDY";
l.appendChild(k);
var b=document.createElement("button");
b.innerText="DRAMA";
b.setAttribute("class","btn1");
l.appendChild(b);
var g=document.createElement("button");
g.innerText="ACTION";
g.setAttribute("class","btn1");
l.appendChild(g);
var x=document.createElement("button");
x.innerText="ROMANCE";
x.setAttribute("class","btn1");
l.appendChild(x);
var na=document.createElement("button");
na.innerText="THRILLER";
na.setAttribute("class","btn1");
l.appendChild(na);
var ds=document.createElement("button");
ds.innerText="YOUTH";
ds.setAttribute("class","btn1");
l.appendChild(ds);
var cri=document.createElement("button");
cri.innerText="CRIME";
cri.setAttribute("class","btn1");
l.appendChild(cri);
 var m =document.getElementById("fs");
k.addEventListener("click",function(){
    r.innerText="";
    z.innerText="";
     za.innerText="";
     thr.innerText="";
     yout.innerText="";
     crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.genre);
        if(movies.genre.toLowerCase().includes("comedy")){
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
     thr.innerText="";
     yout.innerText="";
     crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.genre.toLowerCase().includes("drama")){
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
    thr.innerText="";
    yout.innerText="";
    crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            var mov=movies.genre.includes("drama");
            console.log(mov);
        if(movies.genre.toLowerCase().includes("action")){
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
    thr.innerText="";
    yout.innerText="";
    crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.genre.toLowerCase().includes("romance")){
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

var thr=document.getElementById("f6");
na.addEventListener("click",function(){
    r.innerText="";
    m.innerText="";
    z.innerText="";
    za.innerText="";
    yout.innerText="";
    crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.genre.toLowerCase().includes("thriller")){
            var av=document.createElement("div");
            var as=document.createElement("img");
        as.src=movies.image;
        var aw=document.createElement("h1");
        aw.innerText=movies.title;
        aw.style.color="red";
        av.style.border="3px solid purple";
         av.style.borderRadius="5px";
         av.style.width="250px";
         as.style.width="250px";
         as.style.height="250px";
         thr.style.gap="25px";
         thr.style.display="flex";
         thr.style.flexWrap="wrap";
         thr.style.justifyContent="space-around";
        thr.style.marginTop="10px";
         thr.style.backgroundColor="black";
        av.appendChild(as);
        av.appendChild(aw);
        thr.appendChild(av);
        
        }
        
        })
        
});
 
});

var  yout=document.getElementById("f7");
ds.addEventListener("click",function(){
    r.innerText="";
    m.innerText="";
    z.innerText="";
    za.innerText="";
    thr.innerText="";
    crime.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.genre.toLowerCase().includes("youth")){
            var ip=document.createElement("div");
            var sp=document.createElement("img");
        sp.src=movies.image;
        var aws=document.createElement("h1");
        aws.innerText=movies.title;
        aws.style.color="red";
        ip.style.border="3px solid purple";
         ip.style.borderRadius="5px";
         ip.style.width="250px";
         sp.style.width="250px";
         sp.style.height="250px";
         yout.style.gap="25px";
         yout.style.display="flex";
         yout.style.flexWrap="wrap";
         yout.style.justifyContent="space-around";
        yout.style.marginTop="10px";
         yout.style.backgroundColor="black";
        ip.appendChild(sp);
        ip.appendChild(aws);
        yout.appendChild(ip);
        
        }
        
        })
        
});
 
});


var  crime=document.getElementById("f11");
cri.addEventListener("click",function(){
    r.innerText="";
    m.innerText="";
    z.innerText="";
    za.innerText="";
    thr.innerText="";
    yout.innerText="";
    fetch("http://localhost:3000/movies").
    then(res=>res.json()).
    then(data=>{console.log(data)
        data.forEach(function(movies){
            console.log(movies.language);
        if(movies.genre.toLowerCase().includes("crime")){
            var ch=document.createElement("div");
            var dv=document.createElement("img");
        dv.src=movies.image;
        var jlh=document.createElement("h1");
        jlh.innerText=movies.title;
        jlh.style.color="red";
        ch.style.border="3px solid purple";
         ch.style.borderRadius="5px";
         ch.style.width="250px";
         dv.style.width="250px";
         dv.style.height="250px";
         crime.style.gap="25px";
         crime.style.display="flex";
         crime.style.flexWrap="wrap";
         crime.style.justifyContent="space-around";
        crime.style.marginTop="10px";
         crime.style.backgroundColor="black";
        ch.appendChild(dv);
        ch.appendChild(jlh);
        crime.appendChild(ch);
        
        }
        
        })
        
});
 
});

