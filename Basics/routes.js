const fs = require('fs');

const requestHandler = (req, res) => {
    const { url: path } = req;

    switch (path) {
        case "/home":
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.write(`
                <!DOCTYPE html>
                <html lang="en">
                    <head>
                        <title>Home</title>            
                    </head>
                    <body>
                        <h1>Hello everyone</h1> 
                    </body>
                </html>
            `);
            res.end();
            break;

        case "/form":
            const body = [];

            req.on('data', chunk => {
                body.push(chunk);
            });

            req.on('end', () => {
                const bodyString = Buffer.concat(body).toString();
                const message = bodyString.split('=')[1];

                fs.writeFile('message.txt', message, (err) => {
                    if (err) {
                        console.log(err);
                        return;
                    }

                    res.statusCode = 301;
                    res.setHeader('location', 'home');
                    res.end();
                });
            });
            break;

        default:
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.write(`
                <!DOCTYPE html>
                <html lang="en">
                    <head>
                        <title>Form</title>            
                    </head>
                    <body>
                        <form action="/form" method="post">
                            <input type="text" name="email" />
                            <button type="submit">Submit</button>
                        </form> 
                    </body>
                </html>
            `);
            res.end();
    }
}

module.exports = {
    requestHandler
}