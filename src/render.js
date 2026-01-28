import { generateId } from './utils.js'

// рендерим один ответ
export const renderReply = (reply) => {
	const replyEl = document.createElement('div');
	replyEl.className = 'reply';
	replyEl.setAttribute('data-id', reply.id);
	replyEl.setAttribute('data-type', 'reply');

	const textEl = document.createElement('p');
	textEl.className = 'reply-text';
	textEl.textContent = reply.text;
	replyEl.appendChild(textEl);

	const actionsEl = document.createElement('div');
	actionsEl.className = 'reply-actions controls';

	const likeBtn = document.createElement('button');
	likeBtn.className = 'like-btn like';
	likeBtn.innerHTML = `👍 Лайк <span class="like-count">${reply.likes}</span>`;
	actionsEl.appendChild(likeBtn);

	const deleteBtn = document.createElement('button');
	deleteBtn.className = 'delete-btn';
	deleteBtn.textContent = 'Удалить';
	actionsEl.appendChild(deleteBtn);

	replyEl.appendChild(actionsEl);

	likeBtn.addEventListener('click', () => {
		replyEl.dispatchEvent(new CustomEvent('like', {
			detail: { id: reply.id, isReply: true, parentId: reply.parentId }
		}));
	});

	return replyEl;
}

// рендер комментария с ответами
export const renderComment = (comment) => {
	const commentEl = document.createElement('div');
	commentEl.className = 'comment';
	commentEl.setAttribute('data-id', comment.id);
	commentEl.setAttribute('data-type', 'comment');

	const textEl = document.createElement('p');
	textEl.className = 'comment-text';
	textEl.textContent = comment.text;
	commentEl.appendChild(textEl);

	const actionsEl = document.createElement('div');
	actionsEl.className = 'comment-actions controls';

	const likeBtn = document.createElement('button');
	likeBtn.className = 'like-btn like';
	likeBtn.innerHTML = `👍 Лайк <span class="like-count">${comment.likes}</span>`;
	actionsEl.appendChild(likeBtn);

	const replyBtn = document.createElement('button');
	replyBtn.className = 'reply-btn';
	replyBtn.textContent = 'Ответить';
	actionsEl.appendChild(replyBtn);

	const deleteBtn = document.createElement('button');
	deleteBtn.className = 'delete-btn';
	deleteBtn.textContent = 'Удалить';
	actionsEl.appendChild(deleteBtn);

	commentEl.appendChild(actionsEl);

	const repliesContainer = document.createElement('div');
	repliesContainer.className = 'replies';
	commentEl.appendChild(repliesContainer);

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
	cancelReplyBtn.style.background = '#6b7280';
	replyForm.appendChild(cancelReplyBtn);

	commentEl.appendChild(replyForm);

	comment.replies.forEach(reply => {
		const replyEl = renderReply(reply);
		repliesContainer.appendChild(replyEl);
	});

	// событие like
	likeBtn.addEventListener('click', () => {
		commentEl.dispatchEvent(new CustomEvent('like', {
			detail: { id: comment.id, isReply: false }
		}));
	});

	return commentEl;
};

console.log('renderReply и renderComment готовы!');
