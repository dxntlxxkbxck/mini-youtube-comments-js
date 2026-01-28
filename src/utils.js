// генерация айди
let idCounter = 1;

export const generateId = () => {
	const timestamp = Date.now();
	const random = Math.floor(Math.random() * 1000);
	const id = idCounter++;

	return timestamp * 1000 + random;
};

// тестим
console.log('generateId():', generateId());