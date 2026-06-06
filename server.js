import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const server = http.createServer(async (req, resp) =>{
    const {url, method} = req

    if (url =='/' && method == 'GET'){
        try{
            const html = await fs.readFile('index.html', 'utf-8')
            resp.setHeader('Content-Type', 'text/html; charset=utf-8')
            resp.end(html)
        }catch(error){
            resp.writeHead(500)
            resp.end('error while loading index.html')
        }
    }
    else{
        try{
            const archivePath = path.join('./', url)

            const conteudo = await fs.readFile(archivePath)

            const extension = path.extname(archivePath)

            const map = {  
                '.pdf':  'application/pdf',
                '.jfif': 'image/jfif',
                '.css': 'text/css'
            }

            const typof = map[extension]

            resp.setHeader('Content-type', typof)
            resp.end(conteudo)

        }catch(error){
            resp.writeHead(400)
            resp.end('archive not found')
        }
    }
})
//SOP-The-Thermite-Reaction
server.listen(3030, console.log("loading in localhost:3030/"))