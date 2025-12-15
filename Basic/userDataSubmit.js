const queryString = require('querystring');

function userDataSubmit(req, resp) {
    let dataBody = [];

    req.on('data', (chunk) => {
        dataBody.push(chunk);
    });

    req.on('end', () => {
        const rawData = Buffer.concat(dataBody).toString();
        const readableData = queryString.parse(rawData);
        const dataString = `My name is ${readableData.name} and my gmail is :  ${readableData.email} `;

        console.log(dataString);

        resp.write(`
            <h1>You can get data from the user form here</h1>
            <p>${dataString}</p>
        `);
        resp.end();
    });
}

module.exports = userDataSubmit;
