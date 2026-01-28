// main.js
import { createComment, createReply, likeComment, deleteComment } from './comments.js';
import { renderComment, renderReply } from './render.js';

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
	const commentTextarea = document.getElementById('comment-text');

	// обрабатываем форму добавления комментария
	commentForm.addEventListener('submit', (event) => {
		event.preventDefault(); // предотвращаем перезагрузку страницы

		const text = commentTextarea.value.trim();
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

	// делегирование событий для всех кнопок
	commentsSection.addEventListener('click', (event) => {
		const target = event.target;
		const commentEl = target.closest('.comment[data-type="comment"]');
		const replyEl = target.closest('.reply[data-type="reply"]');
		
		if (!commentEl && !replyEl) return;

		const element = replyEl || commentEl;
		const id = parseInt(element.getAttribute('data-id'));
		const type = element.getAttribute('data-type');

		// обработка лайка
		if (target.classList.contains('like-btn')) {
			handleLike(id, type, element);
		}
		
		// обработка удаления
		if (target.classList.contains('delete-btn')) {
			handleDelete(id, type);
		}
		
		// обработка кнопки ответить
		if (target.classList.contains('reply-btn')) {
			handleReplyToggle(commentEl);
		}
		
		// обработка отправки ответа
		if (target.textContent === 'Отправить' && 
			target.parentElement.classList.contains('reply-form')) {
			handleSubmitReply(commentEl);
		}
		
		// обработка отмены ответа
		if (target.textContent === 'Отмена' && 
			target.parentElement.classList.contains('reply-form')) {
			handleReplyToggle(commentEl);
		}
	});

	// рендерим начальные комментарии
	renderInitialComments(commentsSection);
	
	console.log('App инициализирован! Комментариев:', comments.length);
};

// лайк - обновляет данные и дом
const handleLike = (id, type, element) => {
	let updatedComments = comments;
	let likeElement = null;

	if (type === 'comment') {
		// обновляем комментарий
		updatedComments = comments.map(comment => 
			comment.id === id ? likeComment(comment) : comment
		);
		likeElement = element;
	} else {
		// обновляем ответ
		updatedComments = comments.map(comment => ({
			...comment,
			replies: comment.replies.map(reply => 
				reply.id === id ? likeComment(reply) : reply
			)
		}));
		likeElement = element;
	}

	// обновляем глобальные данные
	comments = updatedComments;
	
	// обновляем только кнопку лайка в дом
	const likeBtn = likeElement.querySelector('.like-btn');
	const likes = parseInt(likeBtn.textContent.match(/\d+/)[0]) + 1;
	likeBtn.textContent = `👍 Лайк (${likes})`;
	
	console.log('👍 Лайк добавлен для ID:', id);
};

// удаление - обновляет данные и дом
const handleDelete = (id, type) => {
	if (type === 'comment') {
		// удаляем комментарий и все его ответы
		comments = deleteComment(comments, id);
	} else {
		// удаляем конкретный ответ
		comments = comments.map(comment => ({
			...comment,
			replies: comment.replies.filter(reply => reply.id !== id)
		}));
	}
	
	// удаляем элемент из дом
	const element = document.querySelector(`[data-id="${id}"]`);
	if (element) {
		element.remove();
	}
	
	console.log('удалён элемент ID:', id);
};

// показать/скрыть форму ответа
const handleReplyToggle = (commentEl) => {
	const replyForm = commentEl.querySelector('.reply-form');
	replyForm.style.display = replyForm.style.display === 'none' ? 'flex' : 'none';
};

// отправка ответа
const handleSubmitReply = (commentEl) => {
	const replyInput = commentEl.querySelector('.reply-form input');
	const text = replyInput.value.trim();
	
	if (!text) return;
	
	// получаем parentId из самого commentEl
	const parentId = parseInt(commentEl.getAttribute('data-id'));
	
	// создаём ответ
	const newReply = createReply(parentId, text);
	
	// добавляем в данные
	const commentId = parseInt(commentEl.getAttribute('data-id'));
	comments = comments.map(comment => 
		comment.id === commentId 
			? { ...comment, replies: [newReply, ...comment.replies] }
			: comment
	);
	
	// рендерим и добавляем ответ в дом
	const repliesContainer = commentEl.querySelector('.replies');
	const replyEl = renderReply(newReply);
	repliesContainer.insertBefore(replyEl, repliesContainer.firstChild);
	
	// скрываем форму и очищаем
	replyInput.value = '';
	handleReplyToggle(commentEl);
	
	console.log('Ответ добавлен:', newReply);
};

// рендер начальных комментариев
const renderInitialComments = (container) => {
	comments.forEach(comment => {
		const commentEl = renderComment(comment);
		container.appendChild(commentEl);
	});
};

// запуск приложения при загрузке дом
document.addEventListener('DOMContentLoaded', initApp);
