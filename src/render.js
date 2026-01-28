import { generateId } from './utils.js'

// рендерим один ответ
export const renderReply = (reply) => {
	// создаем контейнер
	const replyEl = document.createElement('div');
	replyEl.className = 'reply';
	replyEl.setAttribute('data-id', reply.id);
	replyEl.setAttribute('data-type', 'reply');

	// текст ответа
	const textEl = document.createElement('p');
	textEl.className = 'reply-text';
	textEl.textContent = reply.text;
	replyEl.appendChild(textEl);

	// контейнер для кнопок
	const actionsEl = document.createElement('div');
	actionsEl.className = 'reply-actions controls';

	// кнопка лайка
	const likeBtn = document.createElement('button');
	likeBtn.className = 'like-btn';
	likeBtn.textContent = `👍 Лайк (${reply.likes})`;
	actionsEl.appendChild(likeBtn);

	// кнопка удаления
	const deleteBtn = document.createElement('button');
	deleteBtn.className = 'delete-btn';
	deleteBtn.textContent = 'Удалить';
	actionsEl.appendChild(deleteBtn);

	replyEl.appendChild(actionsEl);

	// возвращаем dom
	return replyEl;
}

// рендер комментария с ответами
export const renderComment = (comment) => {
	// создаем контейнер комментария
	const commentEl = document.createElement('div');
	commentEl.className = 'comment';
	commentEl.setAttribute('data-id', comment.id);
	commentEl.setAttribute('data-type', 'comment');

	// текст комментария
	const textEl = document.createElement('p');
	textEl.className = 'comment-text';
	textEl.textContent = comment.text;
	commentEl.appendChild(textEl);

	// контейнер для кнопок
	const actionsEl = document.createElement('div');
	actionsEl.className = 'comment-actions controls';

	// кнопка лайка
	const likeBtn = document.createElement('button');
	likeBtn.className = 'like-btn';
	likeBtn.textContent = `👍 Лайк (${comment.likes})`;
	actionsEl.appendChild(likeBtn);

	// кнопка ответа
	const replyBtn = document.createElement('button');
	replyBtn.className = 'reply-btn';
	replyBtn.textContent = 'Ответить';
	actionsEl.appendChild(replyBtn);

	// кнопка удаления
	const deleteBtn = document.createElement('button');
	deleteBtn.className = 'delete-btn';
	deleteBtn.textContent = 'Удалить';
	actionsEl.appendChild(deleteBtn);

	commentEl.appendChild(actionsEl);

	// контейнер для ответов
	const repliesContainer = document.createElement('div');
	repliesContainer.className = 'replies';
	commentEl.appendChild(repliesContainer);

	// форма ответа, изначально скрыта
	const replyForm = document.createElement('div');
	replyForm.className = 'reply-form small-form';
	replyForm.style.display = 'none';

	const replyInput = document.createElement('input');
	replyInput.type = 'text';
	replyInput.placeholder = 'Напишите ответ..';
	replyInput.required = true;
	replyForm.appendChild(replyInput);

	const submitReplyBtn = document.createElement('button');
	submitReplyBtn.textContent = 'Отправить';
	replyForm.appendChild(submitReplyBtn);

	const cancelReplyBtn = document.createElement('button');
	cancelReplyBtn.textContent = 'Отмена';
	cancelReplyBtn.style.background = '#6b7280'
	replyForm.appendChild(cancelReplyBtn);

	commentEl.appendChild(replyForm);

	// рендерим существующие ответы
	comment.replies.forEach(reply => {
		const replyEl = renderReply(reply);
		repliesContainer.appendChild(replyEl);
	});

	// возвращаем дом элемент
	return commentEl;
};

// тесты
console.log('renderReply и renderComment готовы!');