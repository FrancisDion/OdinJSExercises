const repeatString = function(str, num) {
    if (num < 0) {
        return "ERROR";
    }
    for (i = 0 ; i <= num ; i++) {
        let answer = "";
        for (i = 0 ; i < num ; i++) {
            answer +=str
        }
        return answer;
    }
};

console.log(repeatString("Hey", 3));
// Do not edit below this line
module.exports = repeatString;
