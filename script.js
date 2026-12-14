document.addEventListener('DOMContentLoaded', function () {

    console.log('✅ JavaScript is loaded and ready!');

    // ==========================================
    // 1. DARK MODE LOGIC
    // ==========================================
    const toggleBtn = document.getElementById('darkModeToggle');
    const body = document.body;

    if (toggleBtn) {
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

    // ==========================================
    // 2. MOBILE MENU TOGGLE LOGIC (FULL SCREEN)
    // ==========================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenu && navLinks) {
        // 1. Open/Close menu when clicking hamburger icon
        mobileMenu.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // 2. CLOSE MENU WHEN A LINK IS CLICKED
        const allMenuLinks = document.querySelectorAll('#nav-links a');

        allMenuLinks.forEach(link => {
            link.addEventListener('click', function () {
                // Remove active class from menu and icon to close it
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 3. CONTACT FORM LOGIC
    // ==========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        let contactConfirmDiv = document.getElementById('contactConfirmation');
        if (!contactConfirmDiv) {
            contactConfirmDiv = document.createElement('div');
            contactConfirmDiv.id = 'contactConfirmation';
            contactConfirmDiv.className = 'confirmation-message';
            contactConfirmDiv.style.display = 'none';
            contactForm.appendChild(contactConfirmDiv);
        }

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('📩 Contact form submitted!');

            contactConfirmDiv.textContent = '✅ Thank you! Your message has been sent.';
            contactConfirmDiv.style.display = 'block';
            contactConfirmDiv.style.backgroundColor = '#e8f5e9';
            contactConfirmDiv.style.color = '#2d7d46';
            contactConfirmDiv.style.padding = '1rem';
            contactConfirmDiv.style.borderRadius = '12px';
            contactConfirmDiv.style.border = '1px solid #a5d6a7';

            setTimeout(() => {
                contactForm.reset();
                contactConfirmDiv.style.display = 'none';
            }, 4000);
        });
    }

    // ==========================================
    // 4. ORDER FORM LOGIC
    // ==========================================
    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        let orderConfirmDiv = document.getElementById('orderConfirmation');
        if (!orderConfirmDiv) {
            orderConfirmDiv = document.createElement('div');
            orderConfirmDiv.id = 'orderConfirmation';
            orderConfirmDiv.className = 'confirmation-message';
            orderConfirmDiv.style.display = 'none';
            orderForm.appendChild(orderConfirmDiv);
        }

        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('📦 Order form submitted!');

            orderConfirmDiv.textContent = '✅ Order placed! We\'ll have it ready for you.';
            orderConfirmDiv.style.display = 'block';
            orderConfirmDiv.style.backgroundColor = '#e8f5e9';
            orderConfirmDiv.style.color = '#2d7d46';
            orderConfirmDiv.style.padding = '1rem';
            orderConfirmDiv.style.borderRadius = '12px';
            orderConfirmDiv.style.border = '1px solid #a5d6a7';

            setTimeout(() => {
                orderForm.reset();
                orderConfirmDiv.style.display = 'none';
            }, 4000);
        });
    }

    // ==========================================
    // 5. API FETCH LOGIC (Latest Posts)
    // ==========================================
    let apiSection = document.querySelector('.api-section');
    let postsContainer = document.getElementById('postsContainer');

    if (!apiSection) {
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
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch posts');
                return response.json();
            })
            .then(posts => {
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
            .catch(error => {
                postsContainer.innerHTML = `<p style="text-align:center; color:#d32f2f; padding:2rem 0; grid-column:1/-1;">❌ Failed to load posts. Please refresh the page.</p>`;
                console.error('API Error:', error);
            });
    }

    // ==========================================
    // 6. LOGIN FORM VALIDATION LOGIC
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');

    if (loginForm && loginMessage) {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        if (emailInput && passwordInput) {
            emailInput.addEventListener('input', function () {
                loginMessage.style.display = 'none';
            });
            passwordInput.addEventListener('input', function () {
                loginMessage.style.display = 'none';
            });
        }

        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = emailInput.value;
            const password = passwordInput.value;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            loginMessage.style.display = 'block';

            if (email === "" || password === "") {
                loginMessage.style.color = '#d32f2f';
                loginMessage.textContent = '❌ Please fill in both Email and Password.';
                return;
            }

            if (!emailPattern.test(email)) {
                loginMessage.style.color = '#d32f2f';
                loginMessage.textContent = '❌ Please enter a valid email address.';
                return;
            }

            if (password.length < 8) {
                loginMessage.style.color = '#d32f2f';
                loginMessage.textContent = '❌ Password must be at least 8 characters long.';
                return;
            }

            loginMessage.style.color = '#2d7d46';
            loginMessage.textContent = '✅ Login Successful! (Frontend Demo)';

            loginForm.reset();

            setTimeout(() => {
                loginMessage.style.display = 'none';
            }, 4000);
        });
    }

});
