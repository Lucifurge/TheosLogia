// Sidebar toggle
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Post system
const postBtn = document.getElementById('post-btn');
const textarea = document.querySelector('textarea');
const feed = document.getElementById('feed');

postBtn.addEventListener('click', () => {
  const text = textarea.value.trim();
  if (text === '') return alert('Write something first!');

  const newPost = document.createElement('div');
  newPost.classList.add('post');
  newPost.innerHTML = `<h3>You</h3><p>${text}</p>`;

  feed.prepend(newPost);
  textarea.value = '';
});
