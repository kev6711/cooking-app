import { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import Footer from "../components/Footer";

const Home = () => {
    const [data, setData] = useState([]);
    const [inputValue, setInputValue] = useState("");

    useEffect(() => {
        axios
            .get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`)
            .then((res) => setData(res.data.meals));
    }, [inputValue]);

    return (
        <div className='main-content'>
            <h1>Cooking App</h1>
            <input
                type='text'
                id='search'
                placeholder="Tapez le nom d'un aliment (en anglais)"
                onChange={(e) => setInputValue(e.target.value)}
            />
            <div className='cards-container'>
                {data.map((meal) => {
                    return <Card key={meal.idMeal} meal={meal} />;
                })}
            </div>
            <Footer />
        </div>
    );
};

export default Home;
