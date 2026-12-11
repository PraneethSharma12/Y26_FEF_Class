let name = "Praneeth";
const age = 20;
document.getElementById("studentName").textContent =
    "Name: "+ name;
document.getElementById("studentAge").textContent =
    "Age: "+ age;

document.getElementById("result").innerHTML =
    "Name: "+ name + " <br> Age: "+ age;

    document.write("Name: "+name+ "<br>");
    document.write("Age: "+age+ "<br>");

    function greet(){
        alert("Hello Students");
    }

    let s_name = "Sharma";
    let c1 =95;
    let c2 = 94;
    let c3 = 97;

    //function declaration
    function Total(a,b,c){
        return a+b+c;
    }
    function Average(s){
        return s/3;
    } 

    //function calling

    let sum = Total(c1,c2,c3);

    let avg = Average(sum);


document.write("Total value is "+sum+ "<br>");
document.write("Average value is" +avg);
