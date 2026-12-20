const reverseString = function(str) {
    let reversed = "";
    for (i = str.length - 1 ; i >= 0 ; i-- ) {
        console.log("i: " + i);
        console.log("Letter " + str[i]);
        reversed += str[i];
        console.log("Reversed: " + reversed);
    }
    return reversed;
};

reverseString("Hello");
// Do not edit below this line
module.exports = reverseString;
