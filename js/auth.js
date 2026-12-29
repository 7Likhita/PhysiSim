
/* ===== PHYSISIM DATABASE AUTHENTICATION ===== */

const AUTH_KEY = "physisim_user";

async function registerUser({ name, email, password }) {
    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem(AUTH_KEY, JSON.stringify(data.user));
        }

        return data;

    } catch (error) {
        return {
            success: false,
            message: "Unable to connect to the server."
        };
    }
}


async function loginUser({ email, password, remember }) {
    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({ email, password, remember })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem(AUTH_KEY, JSON.stringify(data.user));
        }

        return data;

    } catch (error) {
        return {
            success: false,
            message: "Unable to connect to the server."
        };
    }
}


async function logoutUser() {
    try {
        await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "same-origin"
        });
    } finally {
        localStorage.removeItem(AUTH_KEY);
    }
}



function getCurrentUser() {
    try {
        const data = localStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        return null;
    }
}



function isLoggedIn() {
    return !!localStorage.getItem(AUTH_KEY);
}
async function resetPassword({ email, newPassword }) {
    try {
        const response = await fetch("/api/auth/reset-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({ email, newPassword })
        });

        return await response.json();

    } catch (error) {
        return {
            success: false,
            message: "Unable to connect to the server."
        };
    }
}