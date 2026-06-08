import express from 'express';

const app = express();

// مهم جداً: بدون هذا السطر req.body لن يعمل مع JSON
app.use(express.json());

// قاعدة بيانات مؤقتة في الذاكرة
const teas = [];

// سنستخدمه لتوليد id جديد لكل Tea
let nextId = 1;

/*
----------------------------------
GET ALL TEAS
----------------------------------
*/
app.get('/teas', (req, res) => {

    // يمكن أيضاً إرجاع [] مباشرة
    if (teas.length === 0) {
        return res.status(200).json([]);
    }

    return res.status(200).json(teas);
});


/*
----------------------------------
GET TEA BY ID
----------------------------------
*/
app.get('/teas/:id', (req, res) => {

    // انتبه: req.params.id ترجع String
    const id = Number(req.params.id);

    const tea = teas.find(t => t.id === id);

    if (!tea) {
        return res.status(404).json({
            message: 'Tea not found'
        });
    }

    return res.status(200).json(tea);
});


/*
----------------------------------
CREATE NEW TEA
----------------------------------
*/
app.post('/teas', (req, res) => {

    const { name, price } = req.body;

    // Validation
    if (!name || price == null) {
        return res.status(400).json({
            message: 'Name and price are required'
        });
    }

    const newTea = {
        id: nextId++, // انتبه لهذا السطر
        name,
        price
    };

    // push خاصة بالمصفوفة وليس Express
    teas.push(newTea);

    return res.status(201).json(newTea);
});


/*
----------------------------------
UPDATE TEA
----------------------------------
*/
app.put('/teas/:id', (req, res) => {

    const id = Number(req.params.id);

    const { name, price } = req.body;

    // أهم خطأ كنت تقع فيه:
    // يجب البحث عن id داخل العنصر
    const index = teas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Tea not found'
        });
    }

    if (!name || price == null) {
        return res.status(400).json({
            message: 'Name and price are required'
        });
    }

    // انتبه ألا تضيع الـ id أثناء التحديث
    teas[index] = {
        id: teas[index].id,
        name,
        price
    };

    return res.status(200).json(teas[index]);
});


/*
----------------------------------
DELETE TEA
----------------------------------
*/
app.delete('/teas/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = teas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Tea not found'
        });
    }

    // splice يحتاج index وليس id
    const deletedTea = teas[index];

    teas.splice(index, 1);

    return res.status(200).json({
        message: 'Tea deleted successfully',
        deletedTea
    });
});

export default app;