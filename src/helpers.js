//
// helpers.js
// Bailey AI Server
//
// created on May 4, 2026
// by Aaron Meche
//

// Handle Error
function HandleError(res, code, errTxt) {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: errTxt }));
}

// Handle Success
function HandleSuccess(res, content) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(content));
}

//
// ------- Errors -------
//

// 404 Error
export function Res404Error(res) {
    return HandleError(res, 404, "POST /prompt only")
}

// Missing Prompt
export function ResNoPrompt(res) {
    return HandleError(res, 400, "Missing prompt")
}

// Misc. Error
export function ResError(res, err) {
    const msg = err instanceof Error ? err.message : String(err)
    return HandleError(res, 500, msg)
}

//
// ------- Success -------
//

// Respond to Success
export function ResSuccess(res, content) {
    return HandleSuccess(res, content)
}