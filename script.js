document.addEventListener('DOMContentLoaded', function () {

    console.log('✅ JavaScript is loaded and ready!');
    const toggleBtn = document.getElementById('darkModeToggle');
    const body = document.body;

    if (!toggleBtn) {
        console.error('❌ Dark mode button not found!');
    } else {
        console.log('✅ Dark mode button found!');

        if (localStorage.getItem('darkMode') === 'enabled') {
            body.classList.add('dark-mode');
            toggleBtn.textContent = '☀️';
        }

        toggleBtn.addEventListener('click', function () {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
                toggleBtn.textContent = '☀️';
            } else {
                localStorage.setItem('darkMode', 'disabled');
                toggleBtn.textContent = '🌙';
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    const contactConfirm = document.getElementById('contactConfirmation');

    if (!contactConfirm && contactForm) {
        const newConfirm = document.createElement('div');
        newConfirm.id = 'contactConfirmation';
        newConfirm.className = 'confirmation-message';
        newConfirm.style.display = 'none';
        contactForm.appendChild(newConfirm);
    }

    const contactConfirmDiv = document.getElementById('contactConfirmation');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('📩 Contact form submitted!');

            if (contactConfirmDiv) {
                contactConfirmDiv.textContent = '✅ Thank you! Your message has been sent. We\'ll get back to you soon.';
                contactConfirmDiv.style.display = 'block';
                contactConfirmDiv.style.backgroundColor = '#e8f5e9';
                contactConfirmDiv.style.color = '#2d7d46';
                contactConfirmDiv.style.padding = '1rem';
                contactConfirmDiv.style.borderRadius = '12px';
                contactConfirmDiv.style.border = '1px solid #a5d6a7';
            }

            setTimeout(() => {
                contactForm.reset();
                if (contactConfirmDiv) {
                    contactConfirmDiv.style.display = 'none';
                }
            }, 4000);
        });
    }
    const orderForm = document.getElementById('orderForm');
    const orderConfirm = document.getElementById('orderConfirmation');

    if (!orderConfirm && orderForm) {
        const newConfirm = document.createElement('div');
        newConfirm.id = 'orderConfirmation';
        newConfirm.className = 'confirmation-message';
        newConfirm.style.display = 'none';
        orderForm.appendChild(newConfirm);
    }

    const orderConfirmDiv = document.getElementById('orderConfirmation');

    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('📦 Order form submitted!');

            if (orderConfirmDiv) {
                orderConfirmDiv.textContent = '✅ Order placed! We\'ll have it ready for you at your chosen pickup time.';
                orderConfirmDiv.style.display = 'block';
                orderConfirmDiv.style.backgroundColor = '#e8f5e9';
                orderConfirmDiv.style.color = '#2d7d46';
                orderConfirmDiv.style.padding = '1rem';
                orderConfirmDiv.style.borderRadius = '12px';
                orderConfirmDiv.style.border = '1px solid #a5d6a7';
            }

            setTimeout(() => {
                orderForm.reset();
                if (orderConfirmDiv) {
                    orderConfirmDiv.style.display = 'none';
                }
            }, 4000);
        });
    }

    let apiSection = document.querySelector('.api-section');
    let postsContainer = document.getElementById('postsContainer');

    if (!apiSection) {
        console.log('ℹ️ API section not found. Adding one dynamically...');

        const orderSection = document.querySelector('.order');
        if (orderSection) {
            apiSection = document.createElement('section');
            apiSection.className = 'api-section';
            apiSection.id = 'api';

            const container = document.createElement('div');
            container.className = 'container';

            container.innerHTML = `
                <h2 class="section-title">Latest <span>Posts</span></h2>
                <div id="postsContainer" class="posts-grid">
                    <p style="text-align:center; color:#6b5f53; grid-column:1/-1; padding:2rem 0;">⏳ Loading posts...</p>
                </div>
            `;

            apiSection.appendChild(container);
            orderSection.parentNode.insertBefore(apiSection, orderSection.nextSibling);

            postsContainer = document.getElementById('postsContainer');
        }
    }

    if (postsContainer) {
        console.log('🔄 Auto-fetching posts from API...');

        fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch posts');
                return response.json();
            })
            .then(posts => {
                console.log(`✅ Successfully fetched ${posts.length} posts automatically!`);
                postsContainer.innerHTML = '';

                posts.forEach(post => {
                    const card = document.createElement('div');
                    card.className = 'post-card';
                    card.innerHTML = `
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                        <span class="post-id">Post #${post.id}</span>
                    `;
                    postsContainer.appendChild(card);
                });
            })
            .catch (error => {
    postsContainer.innerHTML = `<p style="text-align:center; color:#d32f2f; padding:2rem 0; grid-column:1/-1;">❌ Failed to load posts. Please refresh the page.</p>`;
    console.error('API Error:', error);
              });
    }
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent page refresh
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Basic email format check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            loginMessage.style.display = 'block'; // Show message container

            // Validation 1: Check if fields are empty
            if (email === "" || password === "") {
                loginMessage.style.color = '#d32f2f'; // Red color
                loginMessage.textContent = '❌ Please fill in both Email and Password.';
                return; 
            }

            // Validation 2: Email format check
            if (!emailPattern.test(email)) {
                loginMessage.style.color = '#d32f2f'; // Red color
                loginMessage.textContent = '❌ Please enter a valid email address (e.g., name@example.com).';
                return; 
            }

            // Validation 3: Password length check
            if (password.length < 8) {
                loginMessage.style.color = '#d32f2f'; // Red color
                loginMessage.textContent = '❌ Password must be at least 8 characters long.';
                return; 
            }

            // Success block
            loginMessage.style.color = '#2d7d46'; // Green color
            loginMessage.textContent = '✅ Login Successful!';
            
            loginForm.reset();
            
            setTimeout(() => {
                loginMessage.style.display = 'none';
            }, 4000);
        });
    }
});
