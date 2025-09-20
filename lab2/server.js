// Susana Cajavilca Turco  Cod #: 200553998
// COMP3033-01 Web Frameworks and APIs - Lab02

// before creating this server.js file I run on terminal:
// npm init
// npm install connect
// npm install -g nodemon

//then import the modules connect and url
const connect = require("connect");
const url = require("url");

//create a connect app object
const app = connect();

// define middleware function
// Write a GET /lab2 handler function that parses the url for 3 parameters: method, x, and y
// If I was using express, then I would use GET
// however, I am using just connect, then I wil be using 'use'

function handlerLab2(req, res, next) {
  // Parse url to get query parameters
  // url =  Path: /lab2 + Query string (key=value pairs)
  const query = url.parse(req.url, true).query;

  const method = query.method;
  const x = Number(query.x);
  const y = Number(query.y);

  // Validating if inputs are missing or inputs aren't numbers
  if (!method || isNaN(x) || isNaN(y)) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    // with only connect, I can't use res.status() or res.json(), I have to use res.end(JSON.stringify())
    res.end(JSON.stringify({ error: 'Missing or invalid query parameters' }));
    return;
  }

  // Possible values for the method parameter are: "add", "subtract", "multiply", and "divide"
  // Determine which math operation to run based on the value of the method parameter
 //  Perform this math operation on the other 2 values (x and y)
  let result;
  switch (method) {
    case "add":
      result = x + y;
      break;
    case "subtract":
      result = x - y;
      break;
    case "multiply":
      result = x * y;
      break;
    case "divide":
      // what if the the divisor is 0
      if (y === 0) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        // with only connect, I can't use res.status() or res.json(), I have to use res.end(JSON.stringify())
        res.end(JSON.stringify({ error: 'Cannot divide by zero' }));
        return;
      }
      result = x / y;
      break;
    default:
      // If the method value is anything else, show an error message  
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      // with only connect, I can't use res.status() or res.json(), I have to use res.end(JSON.stringify())
      res.end(JSON.stringify({ error: `Method not allowed: '${method}'` }));
      return;
  }
  
  // Returning the full math operation as the required JSON object:
  //create a json
  let responseObject = {
    x: x.toString(),
    y: y.toString(),
    operation: method,
    //result: result
    // to match the requirements
    result: result.toString()
  };
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  // with only connect, I can't use res.status() or res.json(), I have to use res.end(JSON.stringify())
  res.end(JSON.stringify(responseObject));
}

// If I was using express, then I would use GET
// however, I am using just connect, then I wil be using 'use'
app.use('/lab2', handlerLab2);

//start the server on a port
app.listen(3000);
console.log("Server running on http://localhost:3000/");

