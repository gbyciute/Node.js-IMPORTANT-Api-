const express = require('express');
const animals = require('./dogs.js');
const cors = require('cors');
const app = express();
const PORT = 8081;

app.use(express.json());
app.use(cors());

// GET --> GET ALL DOGS
app.get('/dogs', (req, res) => {
    res.send(animals);
});


//get one dog

app.get('/dogs/:id', (req, res) => {
    const oneDog = animals.find(
        (el) => el.id === parseInt(req.params.id)
    );
    if (!oneDog) {
        return res.status(404).send('Dog is not found!!!');
    }

    res.send(oneDog);
})

// POST --> new dog

app.post('/dogs', (req, res) => {
    const newDog = {
        id: Date.now(),
        name: req.body.name,
        colour: req.body.colour
    };
    animals.push(newDog);
    res.send(newDog);
})



//PUT --> update dog colour

app.put('/dogs/:id', (req, res) => {
    const oneDog = animals.find((el) => el.id === parseInt(req.params.id));

    if(!oneDog) {
        return res.status(404).send('Dog is not found again!!!')
    }

    oneDog.name = req.body.name;
    oneDog.colour = req.body.colour;

res.send(oneDog)
});


//delete --> one dog


app.delete('/dogs/:id', (req, res) => {
    const oneDog = animals.find(
        (el) => el.id === parseInt(req.params.id)
    );

    if (!oneDog) {
        return res.status(404).send('Dog is not found');
    }

    const dogObjectIndex = animals.indexOf(oneDog);
    animals.splice(dogObjectIndex, 1);

    res.send({
        message: "Dog was removed successfully!",
        result: oneDog
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); //PATIKRA AR VFEWIKIA
