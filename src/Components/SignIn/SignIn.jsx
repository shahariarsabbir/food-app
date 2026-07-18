import React, { useContext, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/UserContext'
import { app } from '../firebase/firebase.init'
import { getAuth } from 'firebase/auth'

const SignUp = () => {
	const { continueWithByGoogle, userLogin, continueWithByGithub } =
		useContext(AuthContext)
	const [showPassword, setShowPassword] = useState(false)

	const auth = getAuth(app)

	const navigate = useNavigate()
	const location = useLocation()
	const from = location.state?.from?.pathname || '/'

	const handleLogin = (event) => {
		event.preventDefault()
		const form = event.target
		const email = form.email.value
		const password = form.password.value
		console.log(email)
		console.log(password)

		userLogin(email, password)
			.then((result) => {
				const user = result.user
				console.log(user)
				navigate(from, { replace: true })
			})
			.catch((err) => {
				console.log(err)
			})
	}

	const continueWithGoogle = () => {
		continueWithByGoogle()
			.then((result) => {
				const user = result.user
				console.log(user)
				navigate(from, { replace: true })
			})
			.catch((error) => {
				console.log(error)
			})
	}

	const githubAccount = () => {
		continueWithByGithub()
			.then((result) => {
				const user = result.user
				console.log(user)
				navigate(from, { replace: true })
			})
			.catch((error) => {
				console.log(error)
			})
	}
	return (
		<div className="hero min-h-screen">
			<div className="hero content ">
				<div className="card border-1 border-orange-500 shadow-2xl  ">
					<div className="card-body">
						<form onSubmit={handleLogin}>
							<h1 className="text-center text-3xl font-black">SIGN IN</h1>

							<div>
								<label className="label">Email</label>
								<input
									name="email"
									type="email"
									className="input input-bordered w-full"
									placeholder="Enter your email"
									autoComplete="email"
									required
								/>
							</div>
							<div>
								<label className="label">Password</label>
								<input
									name="password"
									type="password"
									className="input input-bordered w-full"
									placeholder="Enter your email"
									autoComplete="new-password"
									required
								/>
							</div>

							<button className="btn bg-[#f2895c] w-full mt-5">SIGN UP</button>
							<Link to="/sign-in">Already Have an Account ?Go to Login</Link>
						</form>

						<button
							onClick={continueWithGoogle}
							className="btn bg-[#f2895c] w-full mt-5"
						>
							LOGIN WITH GOOGLE
						</button>
						<button
							onClick={githubAccount}
							className="btn bg-[#f2895c] w-full mt-5"
						>
							LOGIN WITH GITHUB
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default SignUp
