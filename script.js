function VoterId(){
    let name=document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let date = document.getElementById("date").value;
    let number = document.getElementById("number").value;
    let city=document.getElementById("city").value;
    let result=document.getElementById("result");
    if(!name|| !email|| !number|| !date){
        document.getElementById("result").textContent="please fill all the fields";
        return;
    }
    let birthDate=new Date(date);
    let today=new Date();
    let age=today.getFullYear() - birthDate.getFullYear();
    let monthDiff=today.getMonth() - birthDate.getMonth();
    if(monthDiff<0||(monthDiff==0&& today.getDate()<birthDate.getDate())){
        age--;

    }
    
    if(age>18){
    result.style.color="green";
    result.textContent=
    `Hello $(name),you are allowed to register.your city is $(city).`
    
    }
result.style.color="red";
result.textContent=
            `Hello $(name), sorry you are not allowed to register.your city is $(city)`;


           

}
