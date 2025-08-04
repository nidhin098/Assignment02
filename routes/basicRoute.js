const express = require('express')
const router = express.Router()

router.use(express.json())
router.use(express.urlencoded({ extended: true }))


var data = [{ "i": 1, "name": "John", "designation": "IT Analyst", "location": "Tvm", "salary": 40000 },
{ "i": 2, "name": "Albin", "designation": "Financial Analyst", "location": "Kochi", "salary": 30000 },
{ "i": 3, "name": "", "designation": "Software developer", "location": "Tvm", "salary": 25000 }
]


function employeeroutes(nav) {
    router.get('/', (req, res) => {
        res.render("home", {
            title: 'EJS',
            data,
            nav
        })
    })

    router.get('/form', (req, res) => {
        res.render("addemployee", {
            title: 'form',
            nav
        })
    })

    router.post('/add', (req, res) => {
        data.push(req.body)
        res.redirect('/basic')
    }
    )
    router.get('/edit/:id', (req, res) => {
        const index = req.params.id;
        const employee = data[index];
        res.render("editemployee", { employee, index });
    });
    router.post('/update/:id', (req, res) => {
        const id = req.params.id;
        data[id] = req.body;
        res.redirect('/basic');
    });
    router.post('/delete/:id', (req, res) => {
        const id = req.params.id;
        data.splice(id, 1);
        res.redirect('/basic');
    });
    return router
}
module.exports = employeeroutes