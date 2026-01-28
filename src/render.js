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
	likeBtn.textContent = `Лайк (${reply.likes})`;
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