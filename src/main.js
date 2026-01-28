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
		likes: 0,
		replies: [],
	}
];

// инициализация приложения
const initApp = () => {
	console.log('Инициализация Comments System');

	// находим элементы дом
	const commentForm = document.getElementById('comment-form');
	const commentsSection = document.getElementById('comments');
	const commentTextarea = document.getElementById('comments-text');

	// обрабатываем форму добавления комментария
	commentForm.addEventListener('submit', (event) => {
		event.preventDefault(); // предотвращаем перезагрузку страницы

		const text = commentTextarea.ariaValueMax.trim();
		if (!text) return; // игнорируем пустые комменты

		// создаем новый коммент
		const newComment = createComment(text);

		// добавляем в данные 
		comments = [newComment, ...comments]; // добавляем в начало

		// рендерим и добавляем в дом
		const commentEl = renderComment(newComment);
		commentsSection.insertBefore(commentEl, commentsSection.firstChild);

		// чистим форму
		commentTextarea.value = '';

		console.log('Новый комментарий добавлен:', newComment);
	});
}
