require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const bodyParser=require('body-parser');
const session=require('express-session');
const cookieParser=require('cookie-parser');

const authRoutes=require('./routes/authRoutes');
const postRoutes=require('./routes/postRoutes');
const adminRoutes=require('./routes/adminRoutes');

const app=express();

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MONGODB connected"))
    .catch(err=>console.log(err));

    app.set('view engine','ejs');

    app.use(bodyParser.urlencoded({extended:true}));
    app.use(bodyParser.json());
    app.use(cookieParser());

    app.use(session({
secret:process.env.SESSION_SECRET,
resave:false,
saveUninitialized:false
    }));

    app.use('/',authRoutes);
    app.use('/posts',postRoutes);
    app.use('/admin',adminRoutes);

    app.listen(process.env.PORT,()=>{
        console.log('server running')
    });