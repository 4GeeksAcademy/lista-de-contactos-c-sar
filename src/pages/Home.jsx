import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();
    
    const [loading, setLoading] = useState(false);

    const getContacts = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://playground.4geeks.com/contact/agendas/Pepitox/contacts');
            const data = await response.json();

            if (data.contacts) {
                dispatch({
                    type: 'set_contacts',
                    payload: data.contacts
                });
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getContacts();
    }, []);

    const deleteContact = async (id) => {
        if (window.confirm("¿Eliminar contacto?")) {
            try {
                await fetch(`https://playground.4geeks.com/contact/agendas/Pepitox/contacts/${id}`, {
                    method: 'DELETE'
                });
                getContacts();
            } catch (error) {
                console.error("Error eliminando:", error);
            }
        }
    };

    return (
        <div className="container mt-5 text-center">
            <h1 className="mb-4">Contactos</h1>

            <Link to="/CreateProfile">
                <button className="btn btn-success mb-4">
                    Crear Nuevo Contacto
                </button>
            </Link>

            {loading ? (
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            ) : store.contacts.length === 0 ? (
                <div className="alert alert-warning">
                    No hay contactos. ¡Crea el primero!
                </div>
            ) : (
                <div className="row justify-content-center">
                    {store.contacts.map((contact) => (
                        <div key={contact.id} className="col-md-6 mb-3">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">{contact.name}</h5>
                                    <p className="card-text">
                                        <strong>Email:</strong> {contact.email}<br />
                                        <strong>Teléfono:</strong> {contact.phone || "N/A"}<br />
                                        <strong>Dirección:</strong> {contact.address || "N/A"}
                                    </p>

                                    <div className="d-flex justify-content-center gap-2">
                                        <Link
                                            to={`/EditProfile/${contact.id}`}
                                            className="btn btn-primary btn-sm"
                                        >
                                            Editar Información
                                        </Link>
                                        <button
                                            onClick={() => deleteContact(contact.id)}
                                            className="btn btn-danger btn-sm"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};