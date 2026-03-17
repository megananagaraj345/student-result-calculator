let chart;

function calculateResult(){

let subjects=["ML","DBMS","DLCO","P&S","DTI","OT","ML Lab","DBMS Lab","FSD Lab"];

let marks=[];

for(let i=1;i<=6;i++){

let val=Number(document.getElementById("sub"+i).value);

marks.push(val);

document.getElementById("bar"+i).style.width=val+"%";

}

for(let i=1;i<=3;i++){

let val=Number(document.getElementById("lab"+i).value);

marks.push(val);

document.getElementById("bar"+(i+6)).style.width=val+"%";

}

let total=0;
let fail=false;

marks.forEach(m=>{
if(m<40) fail=true;
total+=m;
});

let percentage=(total/900)*100;

document.getElementById("total").innerText=total;
document.getElementById("percentage").innerText=percentage.toFixed(2)+"%";

let grade="-";

if(percentage>=90) grade="A+";
else if(percentage>=80) grade="A";
else if(percentage>=70) grade="B";
else if(percentage>=60) grade="C";
else grade="D";

document.getElementById("grade").innerText=grade;

let status=document.getElementById("status");

if(fail){

status.innerText="FAIL";
status.className="fail";

document.getElementById("messageBox").innerText="⚠ You failed in one or more subjects.";

}else{

status.innerText="PASS";
status.className="pass";

document.getElementById("messageBox").innerText="🎉 Congratulations! You passed.";

confetti();

}

createTable(subjects,marks);
createStats(subjects,marks);
createChart(subjects,marks);

}

function createTable(subjects,marks){

let table=document.getElementById("resultTable");

table.innerHTML="";

subjects.forEach((s,i)=>{

let status=marks[i]>=40?"Pass":"Fail";

table.innerHTML+=`
<tr>
<td>${s}</td>
<td>${marks[i]}</td>
<td>${status}</td>
</tr>
`;

});

}

function createStats(subjects,marks){

let max=Math.max(...marks);
let min=Math.min(...marks);

let avg=marks.reduce((a,b)=>a+b)/marks.length;

document.getElementById("highest").innerText=max;
document.getElementById("lowest").innerText=min;
document.getElementById("average").innerText=avg.toFixed(2);

}

function createChart(subjects,marks){

if(chart) chart.destroy();

let ctx=document.getElementById("marksChart");

chart=new Chart(ctx,{
type:"bar",
data:{
labels:subjects,
datasets:[{
label:"Marks",
data:marks
}]
}
});

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

function downloadPDF(){

window.print();

}

function resetMarks(){

location.reload();

}