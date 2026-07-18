import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
	const [meals, setMeals] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
			.then((res) => res.json())
			.then((data) => {
				setMeals(data.meals)
				setLoading(false)
			})
	}, [])

	if (loading) {
		return (
			<div className="flex justify-center items-center h-screen">
				Loading...
			</div>
		)
	}

	return (
		<div className="bg-orange-50 min-h-screen">
			{/* Hero */}
			<section className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-20">
				<div className="max-w-7xl mx-auto px-6 text-center">
					<h1 className="text-6xl font-bold">Delicious Food</h1>

					<p className="mt-5 text-xl">
						Fresh meals delivered to your doorstep.
					</p>

					<button className="mt-8 bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold">
						Explore Menu
					</button>
				</div>
			</section>

			{/* Meals */}

			<div className="max-w-7xl mx-auto py-16 px-6">
				<h2 className="text-4xl font-bold mb-10">Popular Meals</h2>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{meals.map((meal) => (
						<div
							key={meal.idMeal}
							className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
						>
							<img
								src={meal.strMealThumb}
								alt={meal.strMeal}
								className="w-full h-60 object-cover"
							/>

							<div className="p-5">
								<h3 className="text-xl font-bold">{meal.strMeal}</h3>

								<p className="text-gray-500 mt-2">{meal.strCategory}</p>

								<p className="text-orange-500 font-semibold mt-1">
									{meal.strArea}
								</p>

								<Link to={`/meal/${meal.idMeal}`}>
									<button className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg">
										View Details
									</button>
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Home
