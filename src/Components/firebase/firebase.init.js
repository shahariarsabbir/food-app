import { initializeApp } from 'firebase/app'

const firebaseConfig = {
	apiKey: 'AIzaSyAEw5ZLqwTVOqFcWkR5i1mZzaFJ-vThOOU',
	authDomain: 'foodapp-32cc2.firebaseapp.com',
	projectId: 'foodapp-32cc2',
	storageBucket: 'foodapp-32cc2.firebasestorage.app',
	messagingSenderId: '879543126352',
	appId: '1:879543126352:web:4abaa17c75350ae4108455',
}

export const app = initializeApp(firebaseConfig)
