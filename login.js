
function login(uname, upass) {
    const name = "Abinesh"
    const pass = "pass"
    let success = true
    let statuscode = 200
    let message = "login Successfully"

    if (uname == name && upass === pass) {
        let login_suss = {
            success: success,
            statuscode: statuscode,
            message: message
        }
        console.log(login_suss)
    }
    else if (uname == name && upass !== pass) {

        let pass_wrong = {
            success: false,
            statuscode: 400,
            message: "Password Wrong"
        }
        console.log(pass_wrong)
    }
    else {

        let user_not_found = {
            success: false,
            statuscode: 400,
            message: "User Name Wrong"
        }
        console.log(user_not_found)
    }
}

login("Abinesh", "pass")