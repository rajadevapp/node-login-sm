const express = require('express');
const cors = require('cors');

const app= express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const userArray = [];

app.get('/', (req,res) =>{
    return res.json({
        success:true,
        message:'Express code is stated in 3000 port'
    });
})

app.post('/register', (req,res) => {
    
    const { email, password, confirm_password } = req.body;
    let valid = 0;
    let errors = {};

    if (!email?.trim()) {
        errors.email = 'Email is required';
        valid++;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.email = 'Enter a valid email address';
        valid++;
    }

    if (!password) {
        errors.password = 'Password is required';
        valid++;
    }

    if (!confirm_password) {
        errors.confirm_password = 'Confirm password is required';
        valid++;
    } else if (password !== confirm_password) {
        errors.confirm_password = 'Passwords do not match';
        valid++;
    }

    if (valid > 0) {
        return res.status(400).json({
            success: false,
            error: errors
        });
    }

    const existingUser = userArray.some(
        user => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            error: {
                email: 'Email already exists'
            }
        });
    }

    userArray.push({
        id: userArray.length + 1,
        email: email.trim(),
        password
    });

    return res.json({
        success:true,
        message:'user registered successfully',
        user:userArray
    })
});

app.post('/login', (req,res) => {

    const { email, password } = req.body;
    let valid = 0;
    let errors = {};

    if (!email?.trim()) {
        errors.email = 'Email is required';
        valid++;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.email = 'Enter a valid email address';
        valid++;
    }

    if (!password) {
        errors.password = 'Password is required';
        valid++;
    }

    if (valid > 0) {
        return res.status(400).json({
            success: false,
            error: errors
        });
    }

    if(userArray.length == 0){
        return res.json({
            success: false,
            error:{
                email:'Please sign up to create an account'
            }
        });
    }

    const userData = userArray.filter((item) => { return item.email === email})

    if(userData.length == 0){
        return res.json({
            success: false,
            error:{
                email:'This email address is not registered. Please sign up to create an account'
            }
        });
    }
    if(userData[0].password !== password){
        return res.json({
            success:false,
            error:{
                password:"Invalid password"
            }
        })
    }
    return res.json({
        success:true,
        message:'user logged successfully',
        user:userData
    })
});
app.listen(3000, () =>{
    console.log('express code are started')
})