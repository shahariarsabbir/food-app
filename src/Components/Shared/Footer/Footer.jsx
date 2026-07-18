import React from 'react'
import { Link } from 'react-router-dom'
import {
	FaFacebook,
	FaInstagram,
	FaTwitter,
	FaYoutube,
	FaMapMarkerAlt,
	FaPhoneAlt,
	FaEnvelope,
} from 'react-icons/fa'

const Footer = () => {
	return (
		<footer className="bg-black text-gray-300">
			{/* Top Section */}
			<div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
				{/* Brand */}
				<div>
					<h2 className="text-3xl font-bold text-orange-500">
						🍔 MAMA'S KITCHEN
					</h2>

					<p className="mt-4 text-sm leading-7">
						Fresh meals delivered to your doorstep with love. Fast delivery,
						delicious food, and an unforgettable experience.
					</p>

					<div className="flex gap-4 mt-6">
						<a
							href="#"
							className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white transition"
						>
							<FaFacebook />
						</a>

						<a
							href="#"
							className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white transition"
						>
							<FaInstagram />
						</a>

						<a
							href="#"
							className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white transition"
						>
							<FaTwitter />
						</a>

						<a
							href="#"
							className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white transition"
						>
							<FaYoutube />
						</a>
					</div>
				</div>

				{/* Quick Links */}
				<div>
					<h3 className="text-xl font-semibold text-orange-500 mb-5">
						Quick Links
					</h3>

					<ul className="space-y-3">
						<li>
							<Link to="/" className="hover:text-orange-500 transition">
								Home
							</Link>
						</li>

						<li>
							<Link to="/menu" className="hover:text-orange-500 transition">
								Menu
							</Link>
						</li>

						<li>
							<Link to="/offers" className="hover:text-orange-500 transition">
								Offers
							</Link>
						</li>

						<li>
							<Link to="/contact" className="hover:text-orange-500 transition">
								Contact
							</Link>
						</li>
					</ul>
				</div>

				{/* Contact */}
				<div>
					<h3 className="text-xl font-semibold text-orange-500 mb-5">
						Contact
					</h3>

					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<FaMapMarkerAlt className="text-orange-500" />
							<span>Bogura, Bangladesh</span>
						</div>

						<div className="flex items-center gap-3">
							<FaPhoneAlt className="text-orange-500" />
							<span>+880 1234-567890</span>
						</div>

						<div className="flex items-center gap-3">
							<FaEnvelope className="text-orange-500" />
							<span>support@foodexpress.com</span>
						</div>
					</div>
				</div>

				{/* Newsletter */}
				<div>
					<h3 className="text-xl font-semibold text-orange-500 mb-5">
						Newsletter
					</h3>

					<p className="text-sm mb-4">
						Subscribe to get our latest offers and updates.
					</p>

					<input
						type="email"
						placeholder="Enter your email"
						className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-orange-500 outline-none"
					/>

					<button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition">
						Subscribe
					</button>
				</div>
			</div>

			{/* Bottom */}
			<div className="border-t border-gray-800">
				<div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">
					<p className="text-sm text-gray-400">
						© 2026 MAMA'S KTCHEN. All Rights Reserved.
					</p>

					<div className="flex gap-6 mt-4 md:mt-0">
						<Link to="/privacy" className="hover:text-orange-500 transition">
							Privacy Policy
						</Link>

						<Link to="/terms" className="hover:text-orange-500 transition">
							Terms of Service
						</Link>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
