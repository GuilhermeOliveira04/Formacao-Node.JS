import express from 'express';
import Category from './Category.js';
import slugify from 'slugify';
import adminAuth from '../middlewares/adminAuth.js';

const router= express.Router();

// ROTA DE CADASTRO DE CATEGORIA
router.get("/admin/categories/new", adminAuth, (req, res) => {
    res.render("admin/categories/new");
})


// ROTA DE SALVAR A CATEGORIA
router.post("/categories/save", (req, res) => {
    var title = req.body.title;
    if(title != undefined){
        Category.create({
            title: title,
            slug: slugify(title)
        }).then(() => {
            res.redirect("/admin/categories");
        })

    }else{
        res.redirect("/admin/categories/new");
    }
})


// ROTA DE LISTAGEM DE CATEGORIAS
router.get("/admin/categories", adminAuth, (req, res) => {
    Category.findAll().then(categories => {
        res.render("admin/categories/index", { categories: categories });

    });
});


// ROTA DE DELETAR CATEGORIA
router.post("/categories/delete", (req, res) => {
    var id = req.body.id;
    if(id != undefined){
        if(!isNaN(id)){

            Category.destroy({
                where: { id: id }
            })
            .then(() => {
                res.redirect("/admin/categories");
            });

        }else{
            res.redirect("/admin/categories");
        }
    }else{
        res.redirect("/admin/categories");
    }
       
})


// ROTA DE EDIÇÃO DE CATEGORIA
router.get("/admin/categories/edit/:id", adminAuth, (req, res) => {
    var id = req.params.id;

    if(isNaN(id)){
        res.redirect("/admin/categories");
        return;
    }

    Category.findByPk(id).then(category => {
        if(category != undefined){
            res.render("admin/categories/edit", { category: category });
        }else{
            res.redirect("/admin/categories");
        }

    }).catch(err => {
        res.redirect("/admin/categories");
    })
    
})

router.post("/categories/update", (req, res) => {
    var id = req.body.id;
    var title = req.body.title;

    Category.update({ title: title, slug: slugify(title) }, {
        where: { id: id }
    }).then(() => {
        res.redirect("/admin/categories");
    })
})

export default router;