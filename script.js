async function add(){
    const text = document.getElementById("txt").value;
    await fetch("/complaints",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({text})
    });
    alert("Added");
}

async function load(){
    const res = await fetch("/complaints");
    const data = await res.json();

    let html = "";
    data.forEach(function(c){
        html += "<div>";
        html += "ID:" + c.id + " | " + c.text + " | " + c.status;
        html += "<button onclick='update(" + c.id + ")'>Resolve</button>";
        html += "<button onclick='del(" + c.id + ")'>Delete</button>";
        html += "</div>";
    });

    document.getElementById("list").innerHTML = html;
}

async function update(id){
    await fetch("/complaints/"+id,{
        method:"PUT",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({status:"resolved"})
    });
    load();
}

async function del(id){
    await fetch("/complaints/"+id,{ method:"DELETE" });
    load();
}