document.getElementById('login-form').addEventListener('submit', async e => {
    e.preventDefault();
    const error = document.getElementById('error');
    try {
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(e.target)))
        });
        if (res.ok) location.href = 'admin.html';
        else error.textContent = 'Invalid username or password';
    } catch {
        error.textContent = 'A network error occurred.';
    }
});
