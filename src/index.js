//
// index.js
// Bailey AI Server
//
// created on May 4, 2026
// by Aaron Meche
//

import { feedRequest } from './worker.js';
import { 
    Res404Error, 
    ResNoPrompt,
    ResSuccess,
    ResError 
} from "./helpers.js"
import http from 'node:http'
import 'dotenv/config'

const port = 8080

const server = http.createServer(async (req, res) => {
    let is404err = (req.method !== 'POST' || req.url !== '/prompt')
    if (is404err) return Res404Error(res)

    try {
        // Gather Request Body
        let body = ""
        for await (const chunk of req) { body += chunk }
        
        // Parse & Extract Request
        const parsed = JSON.parse(body)

        // Handle Missing Prompt
        if (!parsed?.prompt) return ResNoPrompt(res)

        try {
            ResSuccess(res, await feedRequest(parsed))
        }
        catch (err) { ResError(res, err) }
    } 
    catch (err) { ResError(res, err) }
})

server.listen(port, () => {
    console.log(`Bailey server listening on port ${port}`);
});
