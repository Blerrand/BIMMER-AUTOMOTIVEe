const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory car database
let cars = [];

// Create a new car
app.post('/api/cars', (req, res) => {
    const newCar = req.body;
    cars.push(newCar);
    res.status(201).send(newCar);
});

// Get all cars
app.get('/api/cars', (req, res) => {
    res.send(cars);
});

// Get a car by ID
app.get('/api/cars/:id', (req, res) => {
    const car = cars.find(c => c.id === parseInt(req.params.id));
    if (!car) return res.status(404).send('Car not found');
    res.send(car);
});

// Update a car by ID
app.put('/api/cars/:id', (req, res) => {
    let car = cars.find(c => c.id === parseInt(req.params.id));
    if (!car) return res.status(404).send('Car not found');
    Object.assign(car, req.body);
    res.send(car);
});

// Delete a car by ID
app.delete('/api/cars/:id', (req, res) => {
    cars = cars.filter(c => c.id !== parseInt(req.params.id));
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
