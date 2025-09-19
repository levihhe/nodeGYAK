import e from 'express';

const PORT = 3000;
const app = e();

app.use(e.json());

const filmek = [
    {id:1,title:'The Gray Man',year:2022},
    {id:2,title:'Sweeney Todd',year:2007},
    {id:3,title:'Wonder Woman',year:2017},
    {id:4,title:'Mandy',year:2018}
]

//GET
app.get("/filmek", (req,res) => {
    res.status(200).json(filmek);
})

//GET:ID
app.get("/filmek/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const film = filmek.find((film) => film.id = id);
    if (!film) {
        res.status(404).json({message:"Ilyen id-vel nincs film"});
    }
    res.status(200).json(film);
})

//POST
app.post("/filmek", (req,res) => {
    const {title, year} = req.body;
    if (!title || !year) {
        res.status(404).json({message:"Hiányzó adat"});
    }
    const id = filmek[filmek.length-1]?.id+1
    const ujFilm = {id,title,year};
    filmek.push(ujFilm);
    res.status(201).json(ujFilm);
})

//PUT 
app.put("/filmek/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const film = filmek.find((film) => film.id == id);
    if(!film) {
        res.status(404).json({message:"Hibás id"});
    }
    const {title, year} = req.body;
    if (!title || !year) {
        res.status(404).json({message:"Hibás adatok"});
    }
    const index = filmek.indexOf(film);
    filmek[index] = {
        id: film.id,
        title: title,
        year: year
    }
    res.status(200).json(filmek[index]);

})

//DELETE
app.delete("/filmek/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const film = filmek.find(film => film.id == id);
    if (!film) {
        res.status(404).json({message:"Hibás id"});
    }
    filmek.splice(id-1,1);
    res.status(200).json({message:"Sikeresen törölve"});
})


app.listen(PORT, () => {
    console.log(`Server runs on ${PORT}`);
})