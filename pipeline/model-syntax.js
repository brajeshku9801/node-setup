const modelSyntax = (file_name) => {
    return [
        `import { Schema, model } from 'mongoose'\n`,
        `const ${file_name}Schema = new Schema({`,
        `\t`,
        `}, {timestamps: true})\n`,
        `const ${file_name}Model = model('${file_name}', ${file_name}Schema)`,
        `export default ${file_name}Model`
    ]
}

export default modelSyntax