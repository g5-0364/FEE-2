console.clear();
const prompt = require("prompt-sync")();
const section="64";
console.log("\n enter student details for section ",section );
let students=[];

{
    let id=parseInt(prompt("enter student id: "));
    let name=prompt("enter student name: ");
    let marks=parseFloat(prompt("enter student marks: "));
    let student={id,name,marks};
    students.push(student);
}

let marksBase=[];
{
    let idValue=parseInt(prompt("enter student id to search: "));
    let dbmsMarks=parseFloat(prompt("enter dbms marks: "));
    let feeMarks=parseFloat(prompt("enter fee marks: "));
    let marks={idValue,dbmsMarks,feeMarks};
    marksBase.push(marks);
    console.log("marksBase=",marksBase);
}

function fAverage(dbmsMarks,feeMarks){
    let average=(dbmsMarks+feeMarks)/2;
    return average;
}

function fGrade(average){
    let grade="";
    if(average>=90){
        grade="O";
    }else if(average>=80){
        grade="A+";
    }else if(average>=70){
        grade="A";
    }else{
        grade="B";
    }
}

let srNo=1;
console.log("\n student details for section ",section );
console.log("srNo.\t","id\t","name\t","marks\t","average\t","grade");

for(let element1 of students){
    for(let element2 of marksBase){
        if(element1.id==element2.idValue){
            var dbmsMarks=element2.dbmsMarks;
            var feeMarks=element2.feeMarks;
            var average=fAverage(dbmsMarks,feeMarks);
            var grade=fGrade(average);
            //var avg 
            var avg=(a,b)=> (a+b)/2;
            var average=avg(dbmsMarks,feeMarks);

            var g=(p1)=> {
                if(p1>=90){
                    return "O";
                }else if(p1>=80){
                    return "A+";
                }else if(p1>=70){
                    return "A"; 
                }else{
                    return "B";
                }
            }
            var grade=g(average);

        }else{
            continue;
        }
    }
    console.log(srNo+"\t",element1.id,"\t",element1.name,"\t",element1.marks,"\t",average,"\t",grade);
    srNo++;
}
console.log();



