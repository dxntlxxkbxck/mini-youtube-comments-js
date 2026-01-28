import { generateId } from '.utils.js';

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

// увеличиваем лайки
