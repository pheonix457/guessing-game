// console.log("Hello World");
// console.log("Apna college");
// let a=5;
// let b=5;
// console.log("sum is :",a+b);
// let msg="    hello      ";
// let password=prompt("set your password");
// let newPass=password.trim();
// console.log(password);

// let name="apna college";
// let msg="error";

// console.log(msg.toUpperCase());

// let msg="ilovecoding";

// let msg="   hello   ";
// let newMsg=msg.trim();
// console.log("after trim:", newMsg);
// newMsg=newMsg.toUpperCase();
// console.log("after uppercase :",newMsg);

// let newMsg=msg.trim().toUpperCase();
// console.log(newMsg);
// let array=[7,9,0,-2];
// let string="";
// const favMovie="avatar";
// let guess=prompt("guess my favorite movie");

// while((guess!=favMovie) && (guess!="quit")){
//     guess=prompt("wrong guess, please try again");
// }
// if(guess==favMovie){
//     console.log("Congrats!!");
// }else{
//     console.log("you quit");
// }

// let todo=[];

// let req=prompt("please enter your request");

// while(true){
//     if(req=="quit"){
//         console.log("quitting app");
//         break;
//     }

//     if(req=="list"){
//         console.log("-----------");
//         for(let i=0;i<todo.length;i++){
//             console.log(i,todo[i]);
//         }
//         console.log("------------");
//     }else if(req=="add"){
//         let task=prompt("please enter the task you want to add");
//         todo.push(task);
//         console.log("task added");
//     }else if(req=="delete"){
//         let idx=prompt("please enter the task index");
//         todo.splice(idx,1);
//         console.log("task deleted");
//     }else{
//         console.log("wrong request");
//     }

//     req=prompt("please enter your request");
// }

// const post={
//     name:"Kajal",
//     age:20,
//     marks:99.9
// };

// let student2=["Kajal", 20, 99.9];

const max=prompt("enter the max number");

const random=Math.floor(Math.random()*max) +1;
// console.log(random);

let guess=prompt("guess the number");

while (true){
    if(guess=="quit"){
        console.log("quit");
        break;
    }
    if(guess==random){
        console.log("u r right! congrats!! random number was",random);
        break;
    }else if(guess>random){
        guess= prompt("hint: your guess was too large. please try again");
    }else{
        guess=prompt("hint: ur guess was too small. please try again");
    }
}