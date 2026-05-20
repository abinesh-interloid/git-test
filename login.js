function login(uname, upass) {
    const name = "Abinesh"
    const pass = "pass"
    const isName = name === uname
    const isPass = pass === upass
    let loginData = {
        success: isName && isPass ? true : false,
        statusCode: isName && isPass ? 200 : 400,
        message: isName && isPass ? "Login successfully" : !isName ? "User not found" : "Invalid pass"
    }
    return loginData
}

const loginMes = login("Abines", "pass")
console.log(loginMes);
