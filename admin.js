async function loadAdmin(){

var res=await fetch("/complaints");
var data=await res.json();

var table=document.getElementById("adminTable");
table.innerHTML="";

for(var i=0;i<data.length;i++){
var name=data[i].name||"NA";
var problem=data[i].subject||data[i].text||"NA";
var description=data[i].description||"NA";

var badge="";

if(data[i].status=="resolved"){
badge="<span class='resolved'>Resolved</span>";
}
else if(data[i].status=="rejected"){
badge="<span class='rejected'>Rejected</span>";
}
else{
badge="<span class='pending'>Pending</span>";
}

table.innerHTML+="<tr>"+
"<td>"+data[i].id+"</td>"+
"<td>"+name+"</td>"+
"<td>"+problem+"</td>"+
"<td>"+description+"</td>"+
"<td>"+badge+"</td>"+
"<td>"+
"<button class='actBtn resolveBtn' onclick='resolve("+data[i].id+")'>Resolve</button>"+
"<button class='actBtn rejectBtn' onclick='reject("+data[i].id+")'>Reject</button>"+
"<button class='actBtn deleteBtn' onclick='del("+data[i].id+")'>Delete</button>"+
"</td>"+
"</tr>";

}}

async function resolve(id){

await fetch("/complaints/"+id,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({status:"resolved"})
});
loadAdmin();
}

async function reject(id){
await fetch("/complaints/"+id,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({status:"rejected"})
});
loadAdmin();
}

async function del(id){
await fetch("/complaints/"+id,{method:"DELETE"});
loadAdmin();
}
loadAdmin();