async function addComplaint(){

var name=document.getElementById("name").value;

var email=document.getElementById("email").value;

var subject=document.getElementById("subject").value;

var description=document.getElementById("txt").value;

await fetch("/complaints",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
name:name,
email:email,
subject:subject,
description:description
})
});

alert("Complaint Submitted");

}