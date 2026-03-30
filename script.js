function checkNumber() {
    let num = document.getElementById("num").value;

    // Odd or Even
    let type = (num % 2 == 0) ? "Even" : "Odd";

    //  square 
    let square = num * num;

    // Example biggest (with fixed numbers)
    let biggest = Math.max(num,10,20);

    document.getElementById("result").innerHTML =
        "Type: " + type + "<br>" +
        "square: " + square + "<br>" +
        "Biggest:  (with 10,20): " + biggest
}