var express=require('express');
var cors=require('cors');
var mailHandler=require('./controllers/mailhandler');
var bookingService=require('./controllers/bookingHandler');
var purchaseHandler=require('./controllers/productHandler');
var app=express();
app.use(cors());
app.use(express.static('public'));
app.use(express.static(__dirname));
app.use(express.static('images'));
app.use(express.json());
var dir='./views';
app.post('/booking',(req,res)=>{
    console.log(req.body);
   
    bookingService.bookService(process.env.myMail,req.body.n,req.body.t,`Name: ${req.body.n} \n Service Type: ${req.body.t} \n Date: ${req.body.d} \n Time:${req.body.T} \n  Phone: ${req.body.P} \n Region: ${req.body.r}`)
    .then((data)=>{
        if(data){
             res.json({message:"message received!"});
        }
    }).catch(err=>console.log(err)); 
}) 
app.post('/sendRequest',(req,res)=>{
    console.log(req.body.Name);
     mailHandler.sendEmail('gassafe78@gmail.com',req.body.Name,` Hello I have an issue! : \n ${req.body.Message} \n Here's my info \n Name: ${req.body.Name} \n Email: ${req.body.Email} \n Phone Number: ${req.body.Phone} \n Subject: ${req.body.Subject}`)
    .then((data)=>{
        if(data){
            res.json({message:'Successful!'})
        }
        }
    )
    .catch(err=>{console.log(err)
       console.log(err)
    })
})
app.post('/buyproduct',(req,res)=>{
    console.log(req.body);
     purchaseHandler.purchase('gassafe78@gmail.com',` You have a new order! \n Here's my info \n Name: ${req.body.Name} \n Email: ${req.body.Email} \n Phone Number: ${req.body.Phone} \n Region: ${req.body.Region} \n Location: ${req.body._Location}`)
    .then((data)=>{
        if(data){
            res.json({message:'Successful!'})
        }
        }
    )
    .catch(err=>{console.log(err)
       console.log(err)
    })
})
app.get('/',(_req,res)=>{
    res.sendFile('index.html',{root:'./views'});
});
app.get('/product',(_req,res)=>{
    res.sendFile('product.html',{root:dir});
});
app.get('/edu',(_req,res)=>{
    res.sendFile('edu.html',{root:dir});
}); 
app.get('/help',(_req,res)=>{
    res.sendFile('help.html',{root:dir});
});
app.get('/about',(_req,res)=>{
    res.sendFile('about.html',{root:dir});
});
app.get('/serve',(_req,res)=>{
    res.sendFile('serve.html',{root:dir});
});
app.listen(process.env.PORT,'localhost',(err)=>{
    if(err) throw err;
    console.log(`Server running at ${process.env.PORT}!`)
});