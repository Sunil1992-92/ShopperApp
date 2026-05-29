// const express = require('express');
// const mongoClient = require('mongodb').MongoClient;
// const cors = require('cors');
// const { MongoClient } = require('mongodb');

// const connectionString = 'mongodb://127.0.0.1:27017';
// const app = express();
// app.use(express.urlencoded({
//     extended: true
// }));

// app.use(express.json());
// app.use(cors());

// app.get('/', (req, res) => {
//     res.send('Welcome to iShop API');
// });

// app.get('/products', async (req, res) => {
//     const clientObject = await mongoClient.connect(connectionString);
//     const dbo = clientObject.db('ishopdb');
//     const documents = await dbo.collection('tblproducts').find({}).toArray();
//     res.send(documents);
//     await clientObject.close();
// });
// app.get('/products/:id', async (req, res) => {
//     const clientObject = await mongoClient.connect(connectionString);
//     const dbo = clientObject.db('ishopdb');
//     const documents = await dbo.collection('tblproducts').find({ Id: parseInt(req.params.id) }).toArray()
//     res.send(documents);
//     await clientObject.close();
// });

// app.get('/categories', async (req, res) => {
//     const clientObject = await mongoClient.connect(connectionString);
//     const dbo = clientObject.db('ishopdb');
//     const documents = await dbo.collection('tblcategories').find({}).toArray();
//     res.send(documents);
//     await clientObject.close();
// });


// app.get('/categories/:category', async (req, res) => {
//     const clientObject = await mongoClient.connect(connectionString);
//     const dbo = clientObject.db('ishopdb');
//     const documents = await dbo.collection('tblproducts').find({ CategoryId: parseInt(req.params.category) }).toArray();
//     res.send(documents);
//     await clientObject.close();
// });

// app.get('/getcustomers', async (req, res) => {
//     const clientObject = await mongoClient.connect(connectionString)
//     const dbo = await clientObject.db('ishopdb');
//     const documents = await dbo.collection('tblcustomers').find({}).toArray()
//     res.send(documents);
//     await clientObject.close();
// });

// app.get('/getadmin', async (req, res) => {
//     const clientObject = await MongoClient.connect(connectionString)
//     const dbo = await clientObject.db('ishopdb');
//     const documents = await dbo.collection('tbladmin').find({}).toArray()
//     res.send(documents);
//     await clientObject.close();
// });

// app.post('/adminregister', async (req, res) => {
//     const clientObject = await MongoClient.connect(connectionString)
//     const dbo = await clientObject.db('ishopdb');
//     var data = {
//         UserId: req.body.UserId,
//         FirstName: req.body.FirstName,
//         LastName: req.body.LastName,
//         Password: req.body.Password
//     }
//     const result = await dbo.collection('tbladmin').insertOne(data);
//     res.send(result);
//     console.log('Record Inserted Successfully')
// })

// app.post('/customerregister', async (req, res) => {
//     const clientObject = await MongoClient.connect(connectionString)
//     const dbo = await clientObject.db('ishopdb');
//     var data = {
//         UserId: req.body.UserId,
//         FirstName: req.body.FirstName,
//         LastName: req.body.LastName,
//         DateOfBirth: new Date(req.body.DateOfBirth),
//         Email: req.body.Email,
//         Gender: req.body.Gender,
//         Address: req.body.Address,
//         PostalCode: req.body.PostalCode,
//         State: req.body.State,
//         Country: req.body.Country,
//         Mobile: req.body.Mobile,
//         Password: req.body.Password,
//         Confirm_Password:req.body.Confirm_Password
//     }
//     const result = await dbo.collection('tblcustomers').insertOne(data)
//     res.send();
//     console.log('Customer Record Sucessfully')
// })
// app.listen(8080);
// console.log(`Server Listening : http://127.0.0.1:8080`);







const express = require('express');
const mongoClient = require('mongodb').MongoClient;
const cors = require('cors');
const { MongoClient } = require('mongodb');

const connectionString = 'mongodb+srv://sunil_nit:123456@cluster0.eijrwyv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const app = express();
app.use(express.urlencoded({
    extended: true
}));

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Welcome to iShop API');
});

app.get('/products', async (req, res) => {
    const clientObject = await mongoClient.connect(connectionString);
    const dbo = clientObject.db('ishopdb');
    const documents = await dbo.collection('tblproducts').find({}).toArray();
    res.send(documents);
    await clientObject.close();
});
app.get('/products/:id', async (req, res) => {
    const clientObject = await mongoClient.connect(connectionString);
    const dbo = clientObject.db('ishopdb');
    const documents = await dbo.collection('tblproducts').find({ Id: parseInt(req.params.id) }).toArray()
    res.send(documents);
    await clientObject.close();
});

app.get('/categories', async (req, res) => {
    const clientObject = await mongoClient.connect(connectionString);
    const dbo = clientObject.db('ishopdb');
    const documents = await dbo.collection('tblcategories').find({}).toArray();
    res.send(documents);
    await clientObject.close();
});


app.get('/categories/:category', async (req, res) => {
    const clientObject = await mongoClient.connect(connectionString);
    const dbo = clientObject.db('ishopdb');
    const documents = await dbo.collection('tblproducts').find({ CategoryId: parseInt(req.params.category) }).toArray();
    res.send(documents);
    await clientObject.close();
});

app.get('/getcustomers', async (req, res) => {
    const clientObject = await mongoClient.connect(connectionString)
    const dbo = await clientObject.db('ishopdb');
    const documents = await dbo.collection('tblcustomers').find({}).toArray()
    res.send(documents);
    await clientObject.close();
});

app.get('/getadmin', async (req, res) => {
    const clientObject = await MongoClient.connect(connectionString)
    const dbo = await clientObject.db('ishopdb');
    const documents = await dbo.collection('tbladmin').find({}).toArray()
    res.send(documents);
    await clientObject.close();
});

app.post('/adminregister', async (req, res) => {
    const clientObject = await MongoClient.connect(connectionString)
    const dbo = await clientObject.db('ishopdb');
    var data = {
        UserId: req.body.UserId,
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        Password: req.body.Password
    }
    const result = await dbo.collection('tbladmin').insertOne(data);
    res.send(result);
    console.log('Record Inserted Successfully')
})

app.post('/customerregister', async (req, res) => {
    const clientObject = await MongoClient.connect(connectionString)
    const dbo = await clientObject.db('ishopdb');
    var data = {
        UserId: req.body.UserId,
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        DateOfBirth: new Date(req.body.DateOfBirth),
        Email: req.body.Email,
        Gender: req.body.Gender,
        Address: req.body.Address,
        PostalCode: req.body.PostalCode,
        State: req.body.State,
        Country: req.body.Country,
        Mobile: req.body.Mobile,
        Password: req.body.Password,
        Confirm_Password:req.body.Confirm_Password
    }
    const result = await dbo.collection('tblcustomers').insertOne(data)
    res.send();
    console.log('Customer Record Sucessfully')
})
// const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});




// This api is correct but not supported by latest "mongoClient.connect() callback execute ho hi nahi raha."
//Aap mongodb package ka newer version (MongoDB Driver v6+) use kar rahe hain, jisme purana callback-based syntax unreliable ya unsupported ho sakta hai.
//Driver ke latest versions me connect() Promise return karta hai, isliye callback-based style issues create kar sakta hai.
//mongoClient.connect(connectionString, function (err, clientObject) 
//Driver ke latest versions me connect() Promise return karta hai, isliye callback-based style issues create kar sakta hai.
// Solution of this cause to use async and await 





// const express = require('express');
// const mongoClient = require('mongodb').MongoClient;

// const cors = require('cors');

// const connectionString = 'mongodb://127.0.0.1:27017';

// const app = express();

// app.use(express.urlencoded({
//     extended: true
// }));
// app.use(express.json());
// app.use(cors());

// app.get('/products', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tblproducts').find({}).toArray(function (err, documents) {
//                 if (!err) {
//                     res.send(documents);
//                 }
//             })
//         }
//     })
// });
// app.get('/products/:id', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tblproducts').find({ id: parseInt(req.params.id) }).toArray(function (err,
//                 documents) {
//                 if (!err) {

//                     res.send(documents);
//                 }
//             })
//         }
//     });
// });

// app.get('/categories', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tblcategories').find({}).toArray(function (err, documents) {
//                 if (!err) {
//                     res.send(documents);
//                 }
//             })
//         }
//     });
// });
// app.get('/categories/:category', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tblproducts').find({ category: req.params.category }).toArray(function (err,
//                 documents) {
//                 if (!err) {
//                     res.send(documents);
//                 }
//             })
//         }
//     });

// });

// app.get('/getcustomers', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tblcustomers').find({}).toArray(function (err, documents) {
//                 if (!err) {
//                     res.send(documents);
//                 }
//             })
//         }
//     });
// });

// app.get('/getadmin', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             dbo.collection('tbladmin').find({}).toArray(function (err, documents) {
//                 if (!err) {
//                     res.send(documents);
//                 }
//             })
//         }
//     });
// });

// app.post('/adminregister', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             var data = {
//                 UserId: req.body.UserId,
//                 FirstName: req.body.FirstName,
//                 LastName: req.body.LastName,
//                 Password: req.body.Password
//             }
//             dbo.collection('tbladmin').insertOne(data, function (err, result) {
//                 if (!err) {
//                     console.log('Record Inserted');
//                 }
//             })
//         }
//     });
// })

// app.post('/customerregister', (req, res) => {
//     mongoClient.connect(connectionString, function (err, clientObject) {
//         if (!err) {
//             const dbo = clientObject.db('ishopdb');
//             var data = {
//                 UserId: req.body.UserId,
//                 FirstName: req.body.FirstName,
//                 LastName: req.body.LastName,
//                 DateOfBirth: new Date(req.body.DateOfBirth),
//                 Email: req.body.Email,
//                 Gender: req.body.Gender,
//                 Address: req.body.Address,

//                 PostalCode: req.body.PostalCode,
//                 State: req.body.State,
//                 Country: req.body.Country,
//                 Mobile: req.body.Mobile,
//                 Password: req.body.Password
//             }
//             dbo.collection('tblcustomers').insertOne(data, function (err, result) {
//                 if (!err) {
//                     console.log('Record Inserted');
//                 }
//             })
//         }
//     });
// })
// app.listen(8080);
// console.log(`Server Listening : http://127.0.0.1:8080`);