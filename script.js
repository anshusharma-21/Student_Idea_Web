let ideas = JSON.parse(localStorage.getItem('student_ideas')) || [];

const pages = document.querySelectorAll('.page');
const ideaFeed = document.getElementById('idea-feed');
const emptyState = document.getElementById('empty-state');
const ideaForm = document.getElementById('idea-form');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const loader = document.getElementById('loader'); 


function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(`${pageId}-page`).classList.add('active');
    
    navLinks.classList.remove('mobile-active');
    if (pageId === 'dashboard') {
        renderIdeas();
    }
    window.scrollTo(0, 0);
}


function prepareAddPage() {
    ideaForm.reset();
    document.getElementById('edit-id').value = '';
    document.getElementById('form-heading').innerText = "Share Your Idea";
    document.getElementById('submit-btn').innerText = "Submit";
    showPage('add');
}

function renderIdeas() {
   
    ideaFeed.innerHTML = '';
    emptyState.classList.add('hidden');
    loader.classList.remove('hidden'); 

    setTimeout(() => {
        loader.classList.add('hidden'); 

        if (ideas.length === 0) {
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            ideas.forEach(idea => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <div class="category-label">${idea.category}</div>

                    <h3>${idea.title}</h3>
                    <p>${idea.desc}</p>

                    <div class="tags-container">
                        ${idea.tags.map(t => t.trim() ? `<span class="tag-blue-chip">${t.trim()}</span>` : '').join('')}
                    </div>

                    <div class="card-actions">
                        <button class="btn-like" onclick="handleLike(${idea.id})"><i class="fas fa-thumbs-up"></i> ${idea.likes}</button>
                        <button class="btn-comm" onclick="toggleComments(${idea.id})"><i class="fas fa-comment"></i> ${idea.comments.length}</button>
                        <button class="btn-edit" onclick="handleEdit(${idea.id})"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn-delete" onclick="handleDelete(${idea.id})"><i class="fas fa-trash"></i> Delete</button>
                    </div>

                    <div id="comment-box-${idea.id}" class="comment-box hidden">
                        <div class="comment-list" id="list-${idea.id}">
                            ${idea.comments.map(c => `<div class="comment-item">${c}</div>`).join('')}
                        </div>
                        <div class="comment-input-area">
                            <input type="text" id="input-${idea.id}" placeholder="Add a comment...">
                            <button class="btn-green" style="padding:5px 10px" onclick="handleAddComment(${idea.id})">Post</button>
                        </div>
                    </div>
                `;
                ideaFeed.appendChild(card);
            });
        }
    }, 600); 
}


ideaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const id = document.getElementById('edit-id').value;
    const title = document.getElementById('idea-title').value;
    const desc = document.getElementById('idea-desc').value;
    const tags = document.getElementById('idea-tags').value.split(',');
    const category = document.getElementById('idea-category').value;

    if (id) {
        const index = ideas.findIndex(i => i.id == id);
        ideas[index] = { ...ideas[index], title, desc, tags, category };
        alert("Idea Updated Successfully! ✨");
    } else {
     
        const newIdea = {
            id: Date.now(),
            title,
            desc,
            tags,
            category,
            likes: 0,
            comments: []
        };
        ideas.unshift(newIdea);
        alert("Idea Added Successfully! 🚀");
    }

    localStorage.setItem('student_ideas', JSON.stringify(ideas));
    showPage('dashboard');
});


function handleLike(id) {
    const idea = ideas.find(i => i.id === id);
    idea.likes++;
    localStorage.setItem('student_ideas', JSON.stringify(ideas));
    renderIdeas();
}

function handleDelete(id) {
    if (confirm("Are you sure you want to delete this?")) {
        ideas = ideas.filter(i => i.id !== id);
        localStorage.setItem('student_ideas', JSON.stringify(ideas));
        renderIdeas();
        alert("Idea Deleted! 🗑️");
    }
}

function handleEdit(id) {
    const idea = ideas.find(i => i.id === id);
    document.getElementById('edit-id').value = idea.id;
    document.getElementById('idea-title').value = idea.title;
    document.getElementById('idea-desc').value = idea.desc;
    document.getElementById('idea-tags').value = idea.tags.join(',');
    document.getElementById('idea-category').value = idea.category;
    
    document.getElementById('form-heading').innerText = "Edit Your Idea";
    document.getElementById('submit-btn').innerText = "Update Idea";
    showPage('add');
}

function toggleComments(id) {
    const box = document.getElementById(`comment-box-${id}`);
    box.classList.toggle('hidden');
}

function handleAddComment(id) {
    const input = document.getElementById(`input-${id}`);
    if (!input.value.trim()) return;
    
    const idea = ideas.find(i => i.id === id);
    idea.comments.push(input.value);
    localStorage.setItem('student_ideas', JSON.stringify(ideas));
    input.value = '';
    renderIdeas();
    alert("Comment posted! 💬");
}
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
});

window.onload = () => showPage('home');