const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/Users')
    .then(() => console.log('Connesso a MongoDB!'))
    .catch(err => console.error('Errore di connessione:', err));

const calcolatriceSchema = new mongoose.Schema({
    numA:       Number,
    numB:       Number,
    somma:      Number,
    differenza: Number,
    createdAt:  { type: Date, default: Date.now }
});

const Calcolatrice = mongoose.model('Calcolatrice', calcolatriceSchema);

app.post('/api/calcolatrice', async (req, res) => {
    try {
        const record = new Calcolatrice({
            numA:       req.body.numA,
            numB:       req.body.numB,
            somma:      req.body.somma,
            differenza: req.body.differenza
        });
        await record.save();
        res.status(201).json({ message: 'Operazione salvata correttamente!' });
    } catch (error) {
        res.status(500).json({ message: 'Errore nel salvataggio', error });
    }
});

app.listen(3000, () => console.log('Server in ascolto sulla porta 3000'));