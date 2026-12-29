const tabButtons = document.querySelectorAll('.tab-button');
const tabPanes = document.querySelectorAll('.tab-pane');

// Generic modal functions to replace alert() and confirm()
function showModal(message, onConfirm = null) {
    const modal = document.getElementById('custom-modal');
    const modalMessage = document.getElementById('modal-message');
    const okBtn = document.getElementById('modal-ok-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');

    modalMessage.textContent = message;
    modal.classList.remove('hidden');

    // Handle both confirm and simple alert cases
    if (onConfirm) {
        okBtn.textContent = 'Confirm';
        cancelBtn.classList.remove('hidden');
        okBtn.onclick = () => {
            modal.classList.add('hidden');
            onConfirm(true);
        };
        cancelBtn.onclick = () => {
            modal.classList.add('hidden');
            onConfirm(false);
        };
    } else {
        okBtn.textContent = 'OK';
        cancelBtn.classList.add('hidden');
        okBtn.onclick = () => {
            modal.classList.add('hidden');
        };
    }
}

function promptChangePassword(username) {
    const modal = document.getElementById('password-modal');
    const title = document.getElementById('password-modal-title');
    const passwordInput = document.getElementById('new-password-input');
    const saveBtn = document.getElementById('password-modal-save');
    const cancelBtn = document.getElementById('password-modal-cancel');

    title.textContent = `Change password for ${username}`;
    passwordInput.value = '';
    modal.classList.remove('hidden');

    saveBtn.onclick = () => {
        const newPassword = passwordInput.value;
        if (newPassword) {
            modal.classList.add('hidden');
            changeUserPassword(username, newPassword);
        } else {
            showModal('Password cannot be empty.');
        }
    };
    cancelBtn.onclick = () => {
        modal.classList.add('hidden');
    };
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.add('hidden'));

        button.classList.add('active');
        document.getElementById(button.id.replace('-tab', '-content')).classList.remove('hidden');
    });
});

async function updateBookingStatus(id, status) {
    showModal(`Are you sure you want to mark this booking as "${status}"?`, async (confirmed) => {
        if (confirmed) {
            try {
                const response = await fetch(`/api/update_booking/${id}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: status })
                });
                if (response.ok) location.reload();
                else {
                    const result = await response.json();
                    showModal(result.error || 'Failed to update booking.');
                }
            } catch (error) {
                console.error('Network error:', error);
                showModal('A network error occurred.');
            }
        }
    });
}

async function saveNotes(id) {
    const notes = document.getElementById(`notes-${id}`).value;
    try {
        const response = await fetch(`/api/save_notes/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ notes: notes })
        });
        if (response.ok) location.reload();
        else {
            const result = await response.json();
            showModal(result.error || 'Failed to save notes.');
        }
    } catch (error) {
        console.error('Network error:', error);
        showModal('A network error occurred.');
    }
}

async function deleteBooking(id) {
    showModal('Are you sure you want to delete this booking?', async (confirmed) => {
        if (confirmed) {
            try {
                const response = await fetch(`/api/delete_booking/${id}`, { method: 'POST' });
                if (response.ok) location.reload();
                else {
                    const result = await response.json();
                    showModal(result.error || 'Failed to delete booking.');
                }
            } catch (error) {
                console.error('Network error:', error);
                showModal('A network error occurred.');
            }
        }
    });
}

// Gallery Functions
async function deleteImage(filename) {
    showModal(`Are you sure you want to delete this image?`, async (confirmed) => {
        if (confirmed) {
            try {
                const response = await fetch(`/api/delete_gallery_image/${filename}`, { method: 'POST' });
                if (response.ok) location.reload();
                else {
                    const result = await response.json();
                    showModal(result.error || 'Failed to delete image.');
                }
            } catch (error) {
                console.error('Network error:', error);
                showModal('A network error occurred.');
            }
        }
    });
}

// User Management Functions
document.getElementById('add-user-form')?.addEventListener('submit', async function(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('/api/add_user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        if (response.ok) {
            showModal('User added successfully!');
            location.reload();
        } else {
            showModal(result.error);
        }
    } catch (error) {
        console.error('Submission error:', error);
        showModal('A network error occurred.');
    }
});

async function changeUserPassword(username, newPassword) {
    try {
        const response = await fetch('/api/update_user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: username, password: newPassword })
        });
        if (response.ok) {
            showModal('Password changed successfully!');
            location.reload();
        } else {
            const result = await response.json();
            showModal(result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showModal('A network error occurred.');
    }
}

async function deleteUser(username) {
    showModal(`Are you sure you want to delete user ${username}?`, async (confirmed) => {
        if (confirmed) {
            try {
                const response = await fetch(`/api/delete_user/${username}`, { method: 'POST' });
                if (response.ok) {
                    showModal('User deleted successfully!');
                    location.reload();
                } else {
                    const result = await response.json();
                    showModal(result.error);
                }
            } catch (error) {
                console.error('Network error:', error);
                showModal('A network error occurred.');
            }
        }
    });
}

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = 'text-white px-4 py-2 rounded-lg text-sm font-semibold';

async function loadDashboard() {
    const res = await fetch('/api/admin-data');
    if (res.status === 401) { location.href = 'login.html'; return; }
    if (!res.ok) { showModal('Could not load the dashboard.'); return; }
    const { role, bookings, users } = await res.json();

    document.getElementById('bookings-list').innerHTML = bookings.length ? '<ul class="divide-y divide-gray-200">' + bookings.map(b => `
        <li class="py-4">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div class="mb-4 sm:mb-0">
                    <h3 class="text-xl font-bold">${esc(b.name)}</h3>
                    <p class="text-gray-600">Email: ${esc(b.email)}</p>
                    <p class="text-gray-600">Service: <span class="font-medium text-indigo-600">${esc(b.service)}</span></p>
                    <p class="text-gray-600">Date &amp; Time: <span class="font-medium text-gray-900">${esc(b.datetime)}</span></p>
                    <p class="text-gray-600 mt-2">Message: ${esc(b.message)}</p>
                    ${b.notes ? `<p class="text-gray-800 mt-2 font-bold">Notes: <span class="font-normal">${esc(b.notes)}</span></p>` : ''}
                    <p class="mt-2 font-bold ${b.status === 'Finished' ? 'text-green-600' : b.status === 'In Progress' ? 'text-yellow-600' : 'text-red-600'}">Status: ${esc(b.status)}</p>
                </div>
                <div class="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <button data-action="progress" data-id="${esc(b.id)}" class="bg-yellow-500 ${btn}">In Progress</button>
                    <button data-action="finish" data-id="${esc(b.id)}" class="bg-green-500 ${btn}">Finished</button>
                    <button data-action="delete-booking" data-id="${esc(b.id)}" class="bg-red-500 ${btn}">Delete</button>
                </div>
            </div>
            <div class="mt-4">
                <label for="notes-${esc(b.id)}" class="block text-sm font-medium text-gray-700">Add Notes</label>
                <textarea id="notes-${esc(b.id)}" rows="2" class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-2">${esc(b.notes)}</textarea>
                <button data-action="notes" data-id="${esc(b.id)}" class="mt-2 w-full py-2 px-4 bg-gray-500 text-white font-bold rounded-md">Save Notes</button>
            </div>
        </li>`).join('') + '</ul>' : '<p class="text-center text-gray-500 py-4">No bookings have been submitted yet.</p>';

    if (role !== 'admin') return;
    document.getElementById('users-tab').classList.remove('hidden');
    document.getElementById('users-list').innerHTML = '<ul class="divide-y divide-gray-200">' + users.map(u => `
        <li class="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div class="mb-2 sm:mb-0"><span class="font-bold">${esc(u.name)}</span> (${esc(u.username)})
                <span class="text-xs ${u.role === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'} rounded-full px-2 py-1 ml-2">${esc(u.role)}</span></div>
            <div class="flex space-x-2">
                <button data-action="password" data-id="${esc(u.username)}" class="bg-gray-500 ${btn}">Change Password</button>
                <button data-action="delete-user" data-id="${esc(u.username)}" class="bg-red-500 ${btn}">Delete</button>
            </div>
        </li>`).join('') + '</ul>';
}

document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const id = el.dataset.id;
    ({
        progress: () => updateBookingStatus(id, 'In Progress'),
        finish: () => updateBookingStatus(id, 'Finished'),
        'delete-booking': () => deleteBooking(id),
        notes: () => saveNotes(id),
        password: () => promptChangePassword(id),
        'delete-user': () => deleteUser(id)
    })[el.dataset.action]?.();
});

loadDashboard();
