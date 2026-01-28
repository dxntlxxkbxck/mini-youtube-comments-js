import { generateId } from './utils.js';

export const createComment = (text) => {
	return {
		id: generateId(),
		text: text.trim(),
		likes: 0,
		replies: [],
	};
};

// ответ на комментарий
export const createReply = (parentId, text) => {
	return {
		id: generateId(),
		parentId: parentId,
		text: text.trim(),
		likes: 0,
	};
};

// увеличиваем лайки на 1
export const likeComment = (comment) => {
	return {
		...comment,
		likes: comment.likes + 1
	};
};

// удаляем комментарий с комментами
export const deleteComment = (comments, id) => {
	return comments.filter(comment => comment.id !== id);
};

// тесты
console.log('createComment("Тест"):', createComment("Тест"));
console.log('createReply(1, "Ответ"):', createReply(1, "Ответ"));
console.log('likeComment({id:1, likes:5, text:"test", replies:[]}):', 
	likeComment({id:1, likes:5, text:"test", replies:[]}));