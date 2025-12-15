import chalk from "chalk"
import inquirer from "inquirer"
import { log } from "console"
import bcrypt from "bcrypt"

import dotenv from 'dotenv'
dotenv.config()

let db = null
import { MongoClient } from "mongodb"
MongoClient.connect(process.env.DB)
.then((conn)=>{
    db = conn.db('sharekit-api')
})
.catch((err)=>log('\ndatabase connection failed !\n',err.message))

log(chalk.bgRed.white.bold(' ✶ ADMIN SIGNUP CONSOLE WINDOW ✶ '));
log(chalk.yellow('* ---------- * ------------ * ----------- * ---------- * ---------- *'));

const options = [
    {
        type: 'list',
        name: 'role',
        message: 'Select one of these options !',
        choices: [
            chalk.blue('user-signup'),
            chalk.green('admin-signup'),
            chalk.red('exit')
        ]
    }
]

const input = [
    {
        type: 'input',
        name: 'fullname',
        message: 'Enter your fullname :',
        validate: (input)=> {
            return input.length < 3 ? 'must have 3 characters required !' : true
        }
    },
    {
        type: 'input',
        name: "mobile",
        message: 'Enter your mobile number :',
        validate: (input) => {
            const mobileRegExp = /^[6-9]\d{9}$/;
            return !mobileRegExp.test(input) ? 'please enter valide mobile number !' : true
        }
    },
    {
        type: 'input',
        name: 'email',
        message: 'Enter your email_id :',
        validate: (input) => {
            const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if(input.length == 0)
                return "Field can't be empty !"

            else if(!emailRegExp.test(input))
                return 'enter valid email_id !'

            return true
        }
    },
    {
        type: 'password',
        name: 'password',
        mask: '*',
        message: 'Enter password :',
        validate: (input) => {
            if(input.length == 0)
                return "Filed can't be empty !"

            else if(input.length < 6 || input.length > 6)
                return 'Password must have 6 characters !'

            return true
        }
    }
]

const user = async () => {
    try{
        let data = await inquirer.prompt(input)
        data.role = 'user'
        const encrypted = await bcrypt.hash(data.password.toString(), 12)
        data.password = encrypted
        const user_collection = db.collection('users')
        await user_collection.insertOne(data)
        log('user has created !')
        process.exit()
    }
    catch(err){
        log(err.message)
        process.exit()
    }
}

const admin = async () => {
    try{
        let data = await inquirer.prompt(input)
        data.role = 'admin'
        const encrypted = await bcrypt.hash(data.password.toString(), 12)
        data.password = encrypted
        const user_collection = db.collection('users')
        await user_collection.insertOne(data)
        log('admin has created !')
        process.exit()
    }
    catch(err){
        log(err.message)
        process.exit()
    }
}

const exit = () => {
    log('exit! to closed the program.')
    process.exit()
}

const createOption = async () => {
    try{
        const option = await inquirer.prompt(options)

        if(option.role.includes('user-signup'))
            return user()

        else if(option.role.includes('admin-signup'))
            return admin()

        return exit()
    }
    catch(err){
        log(err.message)
        process.exit()
    }
}

createOption()
