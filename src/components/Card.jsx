const Card = ({ meal }) => {
    return (
        <article className='card'>
            <h2>{meal.strMeal}</h2>
            <p>Origin : {meal.strCountry}</p>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <p className='description'>{meal.strInstructions}</p>
        </article>
    );
};

export default Card;
