import { generateId } from './utils.js';

export const createComment = (text) => {
	return {
		id: generateId(),
		text: text.trim(),
		likes: 0,
		replies: [],
	};
};

export const createReply = (parentId, text) => {
	return {
		id: generateId(),
		parentId: parentId,
		text: text.trim(),
		likes: 0,
	};
};

export const likeComment = (comment) => {
	return {
		...comment,
		likes: comment.likes + 1
	};
};

export const deleteComment = (comments, id) => {
	return comments.map(comment => {
		// если удаляем сам комментарий - исключаем его полностью
		if (comment.id === id) {
			return null;
		}
		// если удаляем reply внутри этого комментария
		return {
			...comment,
			replies: comment.replies.filter(reply => reply.id !== id)
		};
	}).filter(Boolean);  // убираем null (удалённые комментарии)
};

console.log('createComment("Тест"):', createComment("Тест"));
console.log('createReply(1, "Ответ"):', createReply(1, "Ответ"));
console.log('likeComment({id:1, likes:5, text:"test", replies:[]}):', 
	likeComment({id:1, likes:5, text:"test", replies:[]}));
