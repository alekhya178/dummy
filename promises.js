function getUserDetails(id){
    return new Promise((resolve,reject)=>{
        console.log("fun1 called");
        resolve({userRoll: "678"})// api call
    })
}

function getUserSubjects(userRoll){
    return new Promise((resolve,reject)=>{
        console.log("User roll no", userRoll);
        resolve({userSubId:"en-1"}); //api call
    })
}

function getUserMarks(userSubId){
    return new Promise((resolve, reject)=>{
        console.log("UserSubid", userSubId);
        resolve("getting user marks with subid", userSubId);
    })
};

getUserDetails("123").then((result)=>{
    return getUserSubjects(result.userRoll)
}).then((result)=>{
    return getUserMarks(result.userSubId)
}).then((result)=> console.log(result))
.catch((error)=>console.log(error))