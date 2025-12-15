const enumSyntax = (file_name) => {
    return [
        `export enum ${file_name}EnumStatus = {`,
        '\tpublic = "public"',
        '\tprivate = "private"',
        '}\n',
        `export enum ${file_name}EnumRole = {`,
        '\tuser = "user"',
        '\tadmin = "admin"',
        '}\n',
        `export enum ${file_name}EnumLoader = {`,
        '\tprocessing = "processing"',
        '\tpending = "pending"',
        '\tdispatched = "dispatched"',
        '}\n',
        `export enum ${file_name}EnumMsg = {`,
        '\tactive = "active"',
        '\tfailed = "failed"',
        '\tsuccess = "success"',
        '}\n',
    ]
}

export default enumSyntax