import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const MealDetails = () => {
	const { id } = useParams()

	const [meal, setMeal] = useState(null)

	useEffect(() => {
		fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
			.then((res) => res.json())
			.then((data) => setMeal(data.meals[0]))
	}, [id])

	if (!meal) {
		return (
			<div className="flex justify-center items-center h-screen text-2xl">
				Loading...
			</div>
		)
	}

	return (
		<div className="bg-orange-50 min-h-screen py-10">
			<div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
				<img
					src={meal.strMealThumb}
					alt={meal.strMeal}
					className="w-full h-[450px] object-cover"
				/>

				<div className="p-10">
					<h1 className="text-5xl font-bold text-orange-500">{meal.strMeal}</h1>

					<div className="flex gap-5 mt-5">
						<span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full">
							🍽 {meal.strCategory}
						</span>

						<span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full">
							🌍 {meal.strArea}
						</span>
					</div>

					<h2 className="text-2xl font-bold mt-8">Instructions</h2>

					<p className="mt-4 leading-8 text-gray-600">{meal.strInstructions}</p>

					{meal.strYoutube && (
						<>
							<h2 className="text-2xl font-bold mt-10">Video Tutorial</h2>

							<a
								href={meal.strYoutube}
								target="_blank"
								rel="noreferrer"
								className="inline-block mt-4 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
							>
								▶ Watch on YouTube
							</a>
						</>
					)}

					<div className="mt-10">
						<Link to="/">
							<button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg">
								← Back Home
							</button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export default MealDetails
