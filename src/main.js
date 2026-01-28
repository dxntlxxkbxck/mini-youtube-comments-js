import { createComment, createReply, likeComment, deleteComment } from './comments.js';
import { renderComment, renderReply } from './render.js';

// тут хранятся все наши комментарии
let comments = [];

// главная функция, которая запускает всё приложение
const initApp = () => {
    console.log('запускаем систему комментариев...');

    // если вдруг уже есть какие-то данные в window.commentsData, берем их
    if (window.commentsData && Array.isArray(window.commentsData)) {
        comments = window.commentsData.slice();
    }

    // находим нужные элементы на странице
    const commentForm = document.getElementById('comment-form');
    const commentsSection = document.getElementById('comments');
    const commentTextarea = document.getElementById('comment-text');

    // на всякий случай проверяем, что элементы вообще существуют
    if (!commentForm || !commentsSection || !commentTextarea) {
        console.warn('не нашли нужные элементы на странице');
        return;
    }

    // обработчик отправки новой формы комментария
    commentForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const text = commentTextarea.value.trim();
        if (!text) return; // если текст пустой, ничего не делаем

        // создаем новый комментарий
        const newComment = createComment(text);
        comments = [newComment, ...comments]; // добавляем в начало списка
        
        // обновляем глобальную переменную (пригодится для тестов)
        if (window.commentsData) {
            window.commentsData = comments.slice();
        }
        
        // рисуем новый комментарий на странице
        const commentEl = renderComment(newComment);
        if (commentsSection.firstChild) {
            commentsSection.insertBefore(commentEl, commentsSection.firstChild);
        } else {
            commentsSection.appendChild(commentEl);
        }
        commentTextarea.value = ''; // очищаем текстовое поле
    });

    // обработчик кликов по комментариям (лайки, удаление, ответы)
    commentsSection.addEventListener('click', (event) => {
        const target = event.target;
        const commentEl = target.closest('.comment');
        const replyEl = target.closest('.reply');
        
        // если кликнули мимо комментария или ответа, выходим
        if (!commentEl && !replyEl) return;

        const element = replyEl || commentEl;
        const id = parseInt(element.dataset.id);
        const type = element.dataset.type;

        // обработка лайков
        if (target.classList.contains('like')) {
            if (type === 'comment') {
                comments = comments.map(comment => 
                    comment.id === id ? likeComment(comment) : comment
                );
            } else {
                comments = comments.map(comment => ({
                    ...comment,
                    replies: comment.replies.map(reply => 
                        reply.id === id ? likeComment(reply) : reply
                    )
                }));
            }
            
            // обновляем счетчик лайков прямо на странице
            const likeBtn = element.querySelector('.like');
            const likeCount = likeBtn.querySelector('.like-count');
            const currentLikes = parseInt(likeCount.textContent);
            likeCount.textContent = currentLikes + 1;
        }
        
        // обработка удаления
        if (target.classList.contains('delete-btn')) {
            if (type === 'comment') {
                comments = deleteComment(comments, id);
            } else {
                comments = comments.map(comment => ({
                    ...comment,
                    replies: comment.replies.filter(reply => reply.id !== id)
                }));
            }
            
            // удаляем элемент со страницы
            element.remove();
        }
        
        // показ/скрытие формы ответа
        if (target.classList.contains('reply-btn')) {
            const replyForm = commentEl.querySelector('.reply-form');
            replyForm.style.display = replyForm.style.display === 'none' ? 'flex' : 'none';
        }
        
        // отправка ответа на комментарий
        if (target.type === 'submit' && target.parentElement.classList.contains('reply-form')) {
            event.preventDefault();
            const replyInput = commentEl.querySelector('.reply-form input');
            const text = replyInput.value.trim();
            
            if (!text) return;
            
            const parentId = parseInt(commentEl.dataset.id);
            const newReply = createReply(parentId, text);
            
            // добавляем ответ в массив комментариев
            comments = comments.map(comment => 
                comment.id === parentId 
                    ? { ...comment, replies: [newReply, ...comment.replies] }
                    : comment
            );
            
            // рисуем ответ на странице
            const repliesContainer = commentEl.querySelector('.replies');
            const replyEl = renderReply(newReply);
            repliesContainer.insertBefore(replyEl, repliesContainer.firstChild);
            
            // очищаем поле и скрываем форму
            replyInput.value = '';
            const replyForm = commentEl.querySelector('.reply-form');
            replyForm.style.display = 'none';
        }
        
        // отмена ответа (кнопка "отмена")
        if (target.type === 'button' && target.value === 'отмена') {
            const replyForm = commentEl.querySelector('.reply-form');
            replyForm.style.display = 'none';
        }
    });

    // рисуем начальные комментарии, если они есть
    comments.forEach(comment => {
        const commentEl = renderComment(comment);
        commentsSection.appendChild(commentEl);
    });
};

// если мы в браузере и документ еще грузится, ждем полной загрузки
if (typeof window !== 'undefined' && window.document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else if (typeof window !== 'undefined' && window.document) {
    // если документ уже загружен (например, в тестах), запускаем сразу
    initApp();
}

// экспортируем функции для тестов
export { initApp, comments };