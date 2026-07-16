let studentsname=document.getElementById("studentList")
let passedstudents=document.getElementById("passedStudents")
let failedstudents=document.getElementById("failedStudents")
let totalstudents=document.getElementById("totalStudents")
let inputname=document.getElementById("studentName")
let inputMarks=document.getElementById("studentMarks")

let student=[]
let Marks=[]
function add(){
    student.push(inputname.value);
    Marks.push(inputMarks.value)
}

function show(){
  studentsname.innerHTML=student.map((name,index)=>{
    return `<p>${name}-${Marks[index]}</p>`;
    
  }).join("")
}
function passed(){
    
    passedstudents.innerHTML="";
    for(i=0;i<student.length;i++){
        studentsname+=`<p>${student[i]}- ${Marks[i]}</p>`
            if(Marks[i]>=50){
        passedstudents.innerHTML+=`<p>${student[i]}- ${Marks[i]}: Passed</p>`
    }
}

    }


    function failed(){
        
        failedstudents.innerHTML="";
        for(i=0;i<student.length;i++){
            studentsname+=`<p>${student[i]}- ${Marks[i]}</p>`
            if(Marks[i]<50){
                failedstudents.innerHTML+=`<p>${student[i]}- ${Marks[i]}: Failed</p>`
            }else{
            failedstudents.innerHTML=" Not a student fail in the class "
        }
        }
    }



let count=0;
function total(){
    student.innerHTML="";
    totalstudents.innerHTML="";
    for(i=0;i<student.length;i++){
        student.innerHTML+=`<p>${student[i]}- ${Marks[i]}</p>`
        count=student.length
        totalstudents.innerHTML="Total Students:" + count
    }
}

function Remove() {

    student.shift();
    Marks.shift();
    studentsname.innerHTML=student.map((name,index)=>{
        return `<p>${name}- ${Marks[index]}</p>`
    }).join("")

totalstudents.innerHTML="Total Students:" + student.length;
}


function reset() {

    student = [];
    Marks = [];

    studentsname.innerHTML = "";
    totalstudents.innerHTML = "";
    passedstudents.innerHTML = "";
    failedstudents.innerHTML = "";

    inputname.value = "";
    inputMarks.value = "";
}

