const getDogs = async () => {
    const res = await fetch('http://localhost:8081/dogs');
    const dogs = await res.json();
    console.log(dogs);

}
getDogs();


//GET one dog
const getOneDog = async () => {
    const res = await fetch(`http://localhost:8081/dogs/${id}`);
    const dog = await res.json();
    console.log(dog)
};
getOneDog(3);


//Add dog

const addDog = async () => {
    const res = await fetch('http://localhost:8081/dogs', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name: 'Patutis', colour: 'blasck-pink'})
    });

    console.log(await res.json());
}

addDog();