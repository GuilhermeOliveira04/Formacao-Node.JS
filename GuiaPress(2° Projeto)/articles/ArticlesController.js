import express from 'express';
import Category from '../categories/Category.js';
import Article from './Article.js';
import slugify from 'slugify';
import adminAuth from '../middlewares/adminAuth.js';

const router= express.Router();

// ROTA DE LISTAGEM DE ARTIGOS
router.get("/admin/articles", adminAuth, (req, res) =>{
    Article.findAll({
        include: [{model: Category}]
    }).then(articles => {
        res.render("admin/articles/index", { articles: articles });
    })
})


// ROTA DE CADASTRO DE ARTIGO
router.get("/admin/articles/new", adminAuth, (req, res) => {
    Category.findAll().then(categories => {
        res.render("admin/articles/new", { categories: categories });
    })
})


// ROTA DE SALVAR O ARTIGO
router.post("/admin/articles/save", adminAuth, (req, res) => {
    var title = req.body.title;
    var body = req.body.body;
    var category = req.body.category;

    Article.create({
        title: title,
        slug: slugify(title),
        body: body,
        categoryId: category
    }).then(() => {
        res.redirect("/admin/articles");
    })
})


// ROTA DE DELETAR ARTIGO
router.post("/admin/articles/delete", adminAuth, (req, res) => {
    var id = req.body.id;
    if(id != undefined){
        if(!isNaN(id)){

            Article.destroy({
                where: { id: id }
            })
            .then(() => {
                res.redirect("/admin/articles");
            });

        }else{
            res.redirect("/admin/articles");
        }
    }else{
        res.redirect("/admin/articles");
    }
       
})

// ROTA DE EDIÇÃO DE ARTIGO
router.get("/admin/articles/edit/:id", adminAuth, (req, res) => {
    var id = req.params.id
     if(isNaN(id)){
        res.redirect("/admin/articles");
        return;
    }

    Article.findByPk(id).then(article => {
        if(article != undefined){
            Category.findAll({}).then(categories => {
                res.render("admin/articles/edit", { article:article, categories: categories })
            })
        }else{
            res.redirect("/admin/articles");
        }
    }).catch(err => {
        res.redirect("/admin/articles");
    })

})

// Rota de confirmar Edição do artigo
router.post("/admin/article/update", adminAuth, (req, res) => {
    var id = req.body.id
    var title = req.body.title
    var body = req.body.body
    var categoryId = req.body.category

    Article.update({
        title: title, slug: slugify(title), body: body, categoryId: categoryId
    }, {
        where: {id : id }
    }).then(() => {
        res.redirect("/admin/articles")
    })

})



router.get("/articles/page/:num", (req, res) => {
    var page = req.params.num;
    var offset = 0;

    if(isNaN(page) || page == 0){ 
        offset = 0;
    }else{
        offset = parseInt(page - 1) * 2;
    }

    Article.findAndCountAll({
        limit: 2,
        offset: offset,
        order: [['id', 'DESC']],
    }).then(articles => {

        var next;

        if(offset + 2 >= articles.count){
            next = false;
        }else{
            next = true;
        }
        
        var result = {
            page: parseInt(page),
            next: next,
            articles: articles,
        }

        Category.findAll().then(categories => {
            res.render("admin/articles/page", { result: result, categories: categories })
        })


    })


})

export default router;