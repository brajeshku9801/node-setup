const routerSyntax = (file_name) => {
    return [
        `import express from 'express'`,
        `import Exception from '../util/util.exception.js'`,
        `import * as gard from '../middleware/gard.middleware.js'`,
        `import * as controller from './${file_name}.controller.js'\n`,
        `const ${file_name}Router = express.Router()`,
        `${file_name}Router.get('/', controller.${file_name}Fetch)\n`,
        `export default ${file_name}Router`
    ]
}

export default routerSyntax