import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../Layout/Layout'
import Home from '../Components/Home/Home'
import OrderReview from '../Components/OrderReview/OrderReview'
import SignIn from '../Components/SignIn/SignIn'
import SignUp from '../Components/SignUp/SignUp'
import MealDetails from '../Components/Home/MealDetails/MealDetails'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: 'meal/:id',
				element: <MealDetails />,
			},
			{
				path: '/order-review',
				element: <OrderReview />,
			},
			{
				path: '/sign-in',
				element: <SignIn />,
			},
			{
				path: '/sign-up',
				element: <SignUp />,
			},
		],
	},
])
