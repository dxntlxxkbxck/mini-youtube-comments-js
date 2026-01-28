import { createComment, createReply, likeComment, deleteComment } from './comments.js';
import { renderComment } from './render.js';

// данные комментариев в памяти
let comments = [
	{
		id: 1,
		text: 'Я первый!',
		likes: 5,
		replies: [
			{ id: 91, parentId: 1, text: 'Нет я!', likes: 2 },
			{ id: 101, parentId: 1, text: 'Вы после меня!', likes: 1 },
		]
	},
	{
		id: 2,
		text: 'Этот коммент добавлен через код!',
		likes: 0
		replies: []
	}
];

