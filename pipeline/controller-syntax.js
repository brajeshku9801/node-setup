const controllerSyntax = (file_name) => {
    return [
        `import Exception from '../util/util.exception.js'`,
        `import ${file_name}Model from './${file_name}.model.js'\n`,
        `export const ${file_name}Fetch = Exception(async (req, res) => {`,
        `\tconst ${file_name}s = await ${file_name}Model.find()`,
        `\tres.json(${file_name}s)`,    
        `})`
    ]
}

export default controllerSyntax