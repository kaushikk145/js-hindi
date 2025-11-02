const accountId="144553"
let accountEmail="kaushikkhandait444@gmail.com"
var accountPassword="12345"
accountCity="jamshedpur"
let accountState="jharkhand"

//accountId= 2//not allowed

accountEmail="hc@hc.com"
accountPassword="51545"
accountCity="jaipur"

/*
prefer not to use var
because of issue in block scope and functional scope
*/

console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);
