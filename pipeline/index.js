import chalk from "chalk"
import { log } from "console"
import inquirer from "inquirer"
import { writeFileSync, existsSync, mkdirSync } from "fs"
import path from "path"

import modelSyntax from "./model-syntax.js"
import controllerSyntax from "./controller-syntax.js"
import routerSyntax from "./routes-syntax.js"
// import interfaceSyntax from "./interface-syntax.js"
// import enumSyntax from "./enum-syntax.js"

log(chalk.bgRed.white.bold(' ✶ DEVELOPER CONSOLE WINDOW ✶ '));
log(chalk.yellow('* ---------- * ------------ * ----------- * ---------- * ---------- *'));

const userInput = [
    {
        type: 'input',
        name: 'service',
        message: 'Enter service name :',
        validate: (input) => {
            if(!input.length)
                return "Field can't be empty !"

            else if(input.length < 3)
                return 'Must have 3 characters required !'

            else if(input.includes(" "))
                return "Can't take space between two words !"

            else if(input !== input.toLowerCase())
                return 'Enter only lowercase latter !'

            else if(/[^a-zA-Z-]/.test(input))
                return "Doesn't support number and symbol !"

            return true
        }
    }
]

const createService = async () => {
    try{
        const data = await inquirer.prompt(userInput)
        const service_name = data.service.replace(/-?service$/, '');
        const file_name = service_name.split('-')[0]
        const root_location = process.cwd()
        const folder_path = path.join(root_location, "src", service_name)

        if(existsSync(folder_path))
            return log(chalk.red('Folder already exists !'))

        mkdirSync(folder_path)

        // model
        writeFileSync(path.join(folder_path, `${file_name}.model.js`), modelSyntax(file_name).join('\n').toString())

        // interface
        // writeFileSync(path.join(folder_path, `${file_name}.interface.js`), interfaceSyntax(file_name).join('\n').toString())

        // enum
        // writeFileSync(path.join(folder_path, `${file_name}.enum.js`), enumSyntax(file_name).join('\n').toString())

        // controller
        writeFileSync(path.join(folder_path, `${file_name}.controller.js`), controllerSyntax(file_name).join('\n').toString())

        // routes
        writeFileSync(path.join(folder_path, `${file_name}.routes.js`), routerSyntax(file_name).join('\n').toString())

        log(chalk.green.bold(`${service_name} service created !`))
    }
    catch(err){
        log(chalk.red.bold(err.message))
    }
}

createService()