
import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session'

import connection from './database/database.js';

import categoriesController from './categories/CategoriesController.js';
import articlesController from './articles/ArticlesController.js';
import usersController from './user/UserController.js';

import Article from './articles/Article.js';
import Category from './categories/Category.js';
import User from './user/User.js';




const app = express();

// setup view engine
app.set('view engine', 'ejs');


// setup session
app.use(session({
    secret: 'guiaPress',
    cookie: {
        maxAge: 30000000
    }
}))

//static files
app.use(express.static('public'));
app.use('/css', express.static('node_modules/bootstrap/dist/css'));
app.use('/js', express.static('node_modules/bootstrap/dist/js'));
app.use('/tinymce', express.static('node_modules/tinymce'));
app.use('/tinymce-i18n', express.static('node_modules/tinymce-i18n'));


// setup body-parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());



connection
    .authenticate()
    .then(() => {
        console.log('Conexão com o banco de dados estabelecida com sucesso!');
    })
    .catch((error) => {
        console.error('Erro ao conectar com o banco de dados:', error);
    });



app.use('/',categoriesController);
app.use('/', articlesController);
app.use("/", usersController);




app.get('/', (req, res) => {
    Article.findAll({
        order: [['id', 'DESC']],
        limit: 4
    }).then(articles => {
        Category.findAll().then(categories => {
            res.render("index", { articles: articles, categories: categories });
        })
    })

})

app.get('/:slug', (req, res) => {
    var slug = req.params.slug;

    Article.findOne({
        where: { slug: slug }
    }).then(article => {
        if (article != undefined) {
            Category.findAll().then(categories => {
            res.render("article", { article: article, categories: categories });
        })
        }else {
            res.redirect("/");
        }
    }).catch(err => {
        res.redirect("/");
    })
})

app.get('/category/:slug', (req, res) => {
    var slug = req.params.slug;
    Category.findOne({
        where: { slug: slug },
        include: [{ model: Article }]
    }).then(category => {
        if (category != undefined) {
            Category.findAll().then(categories => {
            res.render("index", { articles: category.articles, categories: categories});
            });
        }else{
            res.redirect("/");
        }
    }).catch(err => {
        res.redirect("/");
    })

})




app.listen(8080, () => {
    console.log('Servidor rodando na porta 8080: http://localhost:8080');
})