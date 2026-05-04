//
// client.js
// Bailey AI Server
//
// created on May 4, 2026
// by Aaron Meche
//

const question = `
Suppose the variable c has the value 3.  What does the following Scheme expression evaluate to?

(car (car (cdr (cdr '(a (b c) (d (e f)))))))

Question 2Select one:

3


(b c)


(e f)


c


d
`.trim()



const request = {
    prompt: question
}

try {
    const response = await fetch("http://localhost:8080/prompt", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request)
    })

    const data = await response.json()
    console.log(data)
}
catch (err) {
    console.error(err)
}
