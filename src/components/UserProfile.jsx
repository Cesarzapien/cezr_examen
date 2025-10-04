import React, { useState } from 'react';

const UserProfile = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchUserData = async () => {
        setLoading(true);
        setUsers([]);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3');
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error("Error fetching user data:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button onClick={fetchUserData} disabled={loading} className="btn btn-primary">
                {loading ? 'Cargando...' : 'Cargar 3 Usuarios con Fetch'}
            </button>
            {users.length > 0 && (
                <ul className="list-group mt-3">
                    {users.map(user => (
                        <li key={user.id} className="list-group-item">
                            <strong>{user.name}</strong> ({user.email})
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default UserProfile;
