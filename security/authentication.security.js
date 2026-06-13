const authModel = require("../models/auth.model");

//Get users

const getUser = (req, res) => {
    if (authModel.length === 0) {
        res.status(404).json({ message: "No users" })
    }

    res.status(200).json(authModel)
}



//Register

const registerUser = (req, res) => {
    const { username, email, password } = req.body;

    //validation 

    if (!username || username.trim() === "") {
        res.status(400).json({ message: "Username is required" })
    }
    if (!password || password === "") {
        res.status(400).json({ message: "Password is required" })
    }
    if (!email || email.trim() === "") {
        res.status(400).json({ message: "Email is required" })
    }

    const userExist = authModel.find(data => data.email === email);

    if (userExist) {
        res.status(400).json({ message: "User account already exist" })
    }

    let otp = Math.floor(1000 + Math.random() * 9999)

    const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password,
        otp
    };

    authModel.push(newUser)
    console.log("Notification :Your OTP for login, Don't share with anyone else", otp);
    res.status(201).json({ message: "User account has been created" })
};

//Login

const loginUser = (req, res) => {
    const { email, password } = req.body;
    const loginPin = req.headers.pin;

    const ValidUser = authModel.find(data => data.email === email && data.password === password);

    if (!ValidUser) {
        res.status(401).json({ message: "Invalid Credentials" })
    }
    if (Number(loginPin) !== ValidUser.otp) {
        res.status(200).json({ message: "Invalid Login Pin" })
    }

    res.status(200).json({ message: "Login successful" })
};

module.exports = { registerUser, loginUser, getUser }