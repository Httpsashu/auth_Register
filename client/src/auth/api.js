const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

async function request(path, options = {}) {
    const res = await fetch(path.startsWith('http') ? path : `${API_BASE}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
        credentials: 'include',
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        const message = data?.message || 'Request failed';
        throw new Error(message);
    }

    return data;
}

export default {
    get: (path) => request(path, { method: 'GET' }),
    post: (path, body) => request(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
};

