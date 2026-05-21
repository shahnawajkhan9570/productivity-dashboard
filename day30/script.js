// Arthmetic Operators -> +, -, *, /, %, **
//    12 + 13 -> 25
//    14 - 8 ->  6
//    8 * 9 ->  72
//    12 / 4 -> 3
//    12 % 13 -> 12
//    4 % 2 -> 0
//    5 % 2 -> 1
//    2 ** 3 -> 8


// Assignment Operators -> =, +=, -=, *=, /=, %=
//    let a = 12;
//    a += 13;
//    a -= 13;
//    a *= 2;
//    a /= 2;
//    a %= 3;


// Comparison Operators -> ==, ===, !=, !==, >, <, >=, <=
    // == not strict compare, NAVER USE this
    // === strict compare , ALWAYS USE THIS
    // != NEVER USE THIS
    // !== ALWAYS USE


    // 12 == "12" -> true
    // 12 === "12" -> false
    // 12 != "12" -> false
    // 12 !== "12" -> true
    // 12 > 13 -> false
    // 12 < 13 -> true
    // 12 >= 12 -> true


// Logical Operators -> &&, ||, !
    //    true && true -> true
    //    true && false -> false
    //    false && true -> false
    //    false && false -> false

    //    true || true -> true
    //    true || false -> true
    //    false || true -> true
    //    false || false -> false

    //    !true -> false


// Ternary Operators -> constion ? doThis : doThat

    // 12 > 13 ? console.log("yes") : console.log("no")


// Type Checking Operators ->  typeof,  instanceof
    // typeof 12  -> number


//  string operator -> + (for concatenation)
    // 5 + "5" -> 55
    // harsh + "sharma" -> harshsharma


//  spread / rest operator -> ... (very important in modern js)
//    spread ...
//     let arr = [1,2,3,4];
//     let arr2 = [...arr];

    //   rest ...
    //     function abcd (...rest){

    //     }
    //     abcd(2,5,5,6,4,3,1)


// nullish coalescing oprerator -> ?? (fallback only when null / undefined)
    // null ?? console.log("sorry") -> sorry


// optional chaining -> ?. (safe access to nested values)
    // let obj = {
        
    // };

    // obj?.name?.first;  -> no error


// variable hoisting in js
//    hoisting ka matlab hai ki variable ko banane se pahle bhi use kiya ja sakta hai

        // console.log(b);
        // var b = 12;    -> undefined