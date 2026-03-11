import express from 'express';
import User from './User.js';
import argon2 from 'argon2';
import 'dotenv/config';
import adminAuth from '../middlewares/adminAuth.js';



const router = express.Router();


router.get("/admin/users", adminAuth, (req, res) => {
    User.findAll().then(users => {
        res.render("admin/users/index", {users})
    })
})

router.get("/admin/users/create", (req, res) => {
    res.render("admin/users/create");
})

router.post("/users/create", async (req, res) => {
    var name = req.body.name;
    var email = req.body.email;
    var password = req.body.password;


    User.findOne({ where: { email: email } }).then(user => {
        if (user != undefined) {
            res.redirect("/admin/users/create");
        }
    })

    if(!name || !email || !password){
        res.redirect("/admin/users/create");
        return
    }

    try {

        process.env.PEPPER

        const pepperPassword = password + process.env.PEPPER;

        const hashedPassword = await argon2.hash(pepperPassword, {
            type: argon2.argon2id,
            memoryCost: 2 * 65536,
            timeCost: 3,
            parallelism: 4,
            hashLength: 32,
        });

        await User.create({
            name: name,
            email: email,
            password: hashedPassword
        })

        res.redirect("/login");
    } catch (error) {
        console.error("Erro ao criar usuário:", error);
        res.redirect("/admin/users/create");
    }




})

router.get("/login", (req, res) => {
    res.render("admin/users/login");
})

router.get("/logout", (req, res) => {
    req.session.user = undefined;
    res.redirect("/");
})


router.post("/authenticate", async (req, res) => {
    var email = req.body.email;
    var password = req.body.password;

    try{
    
        const user = await User.findOne({ where: { email: email } });
        if (user != undefined) {

            const pepperPassword = password + process.env.PEPPER;

            const passwordMatch = await argon2.verify(user.password, pepperPassword);

            if (passwordMatch) {
                req.session.user = {
                    id: user.id,
                    email: user.email,
                    name: user.name
                }
                res.redirect("/");

            }else{
                res.redirect("/login");
            }


        }else{
            
            res.redirect("/login");
        }

    }catch(error){
        console.error("Erro ao autenticar usuário:", error);
        res.redirect("/login");
    }
})

router.post("/admin/users/delete", adminAuth,(req, res) => {
    var userId = req.body.id

    if(userId != undefined){
        if(!isNaN(userId)){

            User.destroy({
                where: {id: userId}
            }).then(() => {
                res.redirect("/admin/users")
            })

        }else{
            res.redirect("/admin/users")
        }

    }else{
        res.redirect("/admin/users")
    }
})

export default router;