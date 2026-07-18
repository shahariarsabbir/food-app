import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../Context/UserContext'
import { app } from '../firebase/firebase.init'
import { getAuth } from 'firebase/auth'

const SignUp = () => {
	const [erorr, setErorr] = useState(false)

	const auth = getAuth(app)
	const { createUser, updateUser, continueWithByGoogle, continueWithByGithub } =
		useContext(AuthContext)

	const handleSignUp = async (event) => {
		event.preventDefault()

		const form = event.target

		const name = form.name.value
		const email = form.email.value
		const password = form.password.value

		console.log('Name:', name)
		console.log('Email:', email)
		console.log('Password:', password)

		if (!/(?=.*?[A-Z])/.test(password)) {
			return setErorr('Password Should be one uppercase')
		}
		if (!/(?=.*?[a-z])/.test(password)) {
			return setErorr('Password Should be include one lowercase')
		}
		if (!/(?=.*?[!#@$%&_])/.test(password)) {
			return setErorr(
				'!,#,@,$,%,&,_, Password should contain one special character',
			)
		}
		if (password.length < 8) {
			return setErorr('Password Should  at least 8 charecters')
		}

		setErorr('')

		createUser(email, password)
			.then((result) => {
				const user = result.user
				const info = {
					displayName: name,
				}
				updateUser(info)
					.then(() => {})
					.catch((err) => console.log(err))
			})
			.catch((error) => {
				console.log(error)
				if (error.message == 'Firebase: Error (auth/email-already-in-use).') {
					setErorr('email already in use')
				}
			})
	}

	const continueWithGoogle = () => {
		continueWithByGoogle()
			.then((result) => {
				const user = result.user
				console.log(user)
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
						<form onSubmit={handleSignUp}>
							<h1 className="text-center text-3xl font-black">SIGN UP</h1>
							<div>
								<label className="label">Name</label>
								<input
									name="name"
									type="text"
									className="input input-bordered w-full"
									placeholder="Enter your email"
									autoComplete="username"
									required
								/>
							</div>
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
