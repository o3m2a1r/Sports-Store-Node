
var express = require('express');
var app = express();

app.use(require('body-parser')());

//set up handlebars view engine
var handlebars = require('express-handlebars')
.create({defaultLayout: 'main'});
app.engine('handlebars',handlebars.engine);
app.set('view engine', 'handlebars');

var product = require('./models/product.js').product;

app.use(express.static(__dirname + '/public'));

app.set("port",process.env.PORT || 3000);

var productList = [];

productList = [
  product(null,"Football",null,25),
  product(null,"Surf Board",null, 179),
  product(null,"Running Shoes",null,95)
]

app.get('/', function(req, res){
  res.render('list',{list : productList});
});

// 404 catch-all handler (middleware)
app.use(function(req,res,next){
  res.status(404);
  res.render('404');
});

// 500 error handler (middleware)
app.use(function(err,req,res,next){
  console.error(err.stack);
  res.status(500);
  res.render('500');
});

app.listen(app.get('port'),function(){
  console.log('Express started on port:'+
  app.get('port') + '; press Ctrl-C to terminate');
});