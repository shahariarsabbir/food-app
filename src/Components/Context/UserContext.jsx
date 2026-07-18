import React, { createContext, useEffect, useState } from 'react'
import {
	GoogleAuthProvider,
	signInWithEmailAndPassword,
	signInWithPopup,
	createUserWithEmailAndPassword,
	getAuth,
	updateProfile,
	onAuthStateChanged,
	signOut,
	GithubAuthProvider,
} from 'firebase/auth'
import { app } from '../firebase/firebase.init'

export const AuthContext = createContext()

const UserContext = ({ children }) => {
	const [user, setUser] = useState({})
	const [loading, setLoading] = useState(true)

	const auth = getAuth(app)
	const googleProvider = new GoogleAuthProvider()
	const githubProvider = new GithubAuthProvider()

	//creating user
	const createUser = (email, password) => {
		setLoading(true)
		return createUserWithEmailAndPassword(auth, EmailAuthCredential, password)
	}

	//updating user
	const updateUser = (info) => {
		setLoading(true)
		return updateProfile(auth.currentUser, info)
	}

	//login user
	const userLogin = (email, password) => {
		setLoading(true)
		return signInWithEmailAndPassword(auth, email, password)
	}

	//logout
	const logOut = () => {
		signOut(auth)
			.then(() => {})
			.catch((error) => {})
	}

	//google user
	const continueWithByGoogle = () => {
		setLoading(true)
		return signInWithPopup(auth, googleProvider)
	}

	//github user
	const continueWithByGithub = () => {
		setLoading(true)
		return signInWithPopup(auth, githubProvider)
	}

	//tracking user
	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			setLoading(false)
			setUser(currentUser)
		})
		return () => unsubscribe()
	}, [])

	const userInfo = {
		createUser,
		updateUser,
		user,
		logOut,
		continueWithByGoogle,
		userLogin,
		continueWithByGithub,
		loading,
	}
	return (
		<AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
	)
}

export default UserContext
