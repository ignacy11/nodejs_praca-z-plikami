import {promises as fsp} from "fs";
import * as path from "path"

// deleting files
/*
function isErrnoException(e: unknown): e is NodeJS.ErrnoException {
    return e instanceof Error && "code" in e;
}

async function safeDeleteFile(filename: string) {
    try {
        await fsp.unlink(filename);
        console.log(`File ${filename} deleted successfully.`);
    } catch (err: unknown) {
        if (isErrnoException(err) && err.code === "ENOENT") {
            console.log("File does not exist, nothing to delete.");
        } else {
            console.error("Error deleting file:", err);
        }
    }
}

safeDeleteFile("test.txt")
*/

const deleteDirectory= async() => {
    try {
        await fsp.mkdir("./directory", {recursive: true})
        console.log("directory deleted")
    } catch (e) {
        console.log(e)
    }
}

const createDirectory = async() => {
    try {
        await fsp.mkdir("directory", {recursive: true})
        console.log("directory created successfully")
    } catch (e) {
        console.log(e)
    }
}

/*
const files = async () => (await fsp.readdir(".")).forEach(console.log)
*/


// path.join, path.resolve, etc
/*
const filePath = path.join("sys","win","win.ini")
console.log(filePath)

const absoluteFilePath = path.resolve("sys","win","win.ini")
console.log(absoluteFilePath)

console.log(path.basename(absoluteFilePath))
console.log(path.extname(absoluteFilePath))

console.log(`__dirname: ${__dirname}`)
console.log(`__filename: ${__filename}`)
*/

// process — istnieje w każdym programie node.js

console.log(process.argv)