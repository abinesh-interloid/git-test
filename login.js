function login(uname, upass) {
    const name = "Abinesh"
    const pass = "pass"
    let loginData = {
        success: true,
        statusCode: 200,
        message: "Login Successfully"
    }

    if (uname == name && upass === pass) {
        return loginData
    }
    else if (uname == name && upass !== pass) {

        loginData = {
            success: false,
            statusCode: 400,
            message: "Password Wrong"
        }
        return loginData
    }


    else {

        loginData = {
            success: false,
            statusCode: 400,
            message: "User Name Wrong"
        }
        return loginData
    }
}

const loginMes = login("Abinesh", "pas")
console.log(loginMes);
