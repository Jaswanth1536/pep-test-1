const container=document.getElementById("container");
const ul= document.createElement("ul");
const students = [
    {name:"puttur", marks:90},{name:"Jaswanth",marks:80},{name:"Thej kiran",marks:99}];
const colors=["lightblue","lightgreen","lightyellow"];

    students.forEach((s,index)=>{
        const li=document.createElement("li");
        li.innerText=`${s.name} - ${s.marks}`;
        li.style.backgroundColor=colors[index];
        ul.appendChild(li);
    });
    container.appendChild(ul);
