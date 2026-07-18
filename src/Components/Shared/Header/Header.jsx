import React, { useContext, useState } from 'react'
import Logo from '../../../assets/logo.png'
import { NavLink, Link } from 'react-router-dom'
import { AuthContext } from '../../Context/UserContext'
import './Header.css'

const Header = () => {
	const { user, logOut } = useContext(AuthContext)
	const [showMenu, setShowMenu] = useState(false)

	const handleLogout = () => {
		logOut()
			.then(() => {
				setShowMenu(false)
			})
			.catch((error) => console.log(error))
	}

	return (
		<div className="bg-[#f76b2f] flex items-center px-8 py-4 shadow-md">
			{/* Logo */}
			<Link to="/">
				<img src={Logo} alt="Logo" className="w-20 h-20" />
			</Link>

			{/* Navigation */}
			<NavLink
				to="/order-review"
				className={({ isActive }) =>
					isActive
						? 'active ml-10 font-semibold'
						: 'ml-10 font-semibold text-white hover:text-gray-200'
				}
			>
				ORDER REVIEW
			</NavLink>

			{/* Right Side */}
			<div className="ml-auto">
				{user ? (
					<div className="relative">
						{/* Avatar */}
						<button
							onClick={() => setShowMenu(!showMenu)}
							className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer"
						>
							{user.photoURL ? (
								<img
									src={user.photoURL}
									alt="Profile"
									className="w-full h-full object-cover"
								/>
							) : (
								<div className="w-full h-full bg-white text-[#f76b2f] flex items-center justify-center text-lg font-bold">
									{(
										user.displayName?.charAt(0) ||
										user.email?.charAt(0) ||
										'U'
									).toUpperCase()}
								</div>
							)}
						</button>

						{/* Dropdown */}
						{showMenu && (
							<div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 border">
								{/* Profile Header */}
								<div className="flex items-center gap-4 p-5 bg-gray-50 border-b">
									{user.photoURL ? (
										<img
											src={user.photoURL}
											alt="Profile"
											className="w-14 h-14 rounded-full object-cover border-2 border-[#f76b2f]"
										/>
									) : (
										<div className="w-14 h-14 rounded-full bg-[#f76b2f] text-white flex items-center justify-center text-2xl font-bold">
											{(
												user.displayName?.charAt(0) ||
												user.email?.charAt(0) ||
												'U'
											).toUpperCase()}
										</div>
									)}

									<div className="overflow-hidden">
										<h2 className="font-semibold text-gray-800 truncate">
											{user.displayName || 'User'}
										</h2>

										<p className="text-sm text-gray-500 truncate">
											{user.email}
										</p>
									</div>
								</div>

								{/* Menu */}
								<div className="py-2">
									<button
										onClick={handleLogout}
										className="w-full px-5 py-3 text-left text-red-600 font-medium hover:bg-red-50 transition-all"
									>
										Logout
									</button>
								</div>
							</div>
						)}
					</div>
				) : (
					<div className="flex gap-4">
						<NavLink
							to="/sign-in"
							className={({ isActive }) =>
								isActive
									? 'active px-4 py-2'
									: 'text-white hover:text-gray-200 px-4 py-2'
							}
						>
							SIGN IN
						</NavLink>

						<NavLink
							to="/sign-up"
							className="bg-white text-[#f76b2f] px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all"
						>
							SIGN UP
						</NavLink>
					</div>
				)}
			</div>
		</div>
	)
}

export default Header
