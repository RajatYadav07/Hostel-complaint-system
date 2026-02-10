async function loadDashboard(){

var res=await fetch("/complaints");
var data=await res.json();

var p=0,r=0,re=0;

var table=document.getElementById("tableData");
table.innerHTML="";

for(var i=0;i<data.length;i++){

var complaint=data[i].subject||data[i].description||data[i].text||"NA";

if(data[i].status=="pending") p++;
else if(data[i].status=="resolved") r++;
else if(data[i].status=="rejected") re++;

table.innerHTML+="<tr>"+
"<td>"+data[i].id+"</td>"+
"<td>"+complaint+"</td>"+
"<td>"+data[i].status+"</td>"+
"</tr>";
}

document.getElementById("total").innerText=data.length;
document.getElementById("pending").innerText=p;
document.getElementById("resolved").innerText=r;
document.getElementById("rejected").innerText=re;
}

setInterval(loadDashboard,2000);
loadDashboard();