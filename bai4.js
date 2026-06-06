function isEven (number){
    if (number %2 ===0 ){
        return true
    }else{
        return false
    }
}
let a = Number(prompt(`Mời bạn nhập vào 1 số`));
alert(isEven(a));