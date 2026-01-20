import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";

export const EditProfile = () => {
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const { theId } = useParams()
    const { store, dispatch } = useGlobalReducer();
    const singleContacts = store.contacts.find(todo => todo.id === parseInt(theId));
    const navigate = useNavigate();
    useEffect(() => {
        if (singleContacts) {
            setName(singleContacts.name);
            setAddress(singleContacts.address);
            setPhone(singleContacts.phone);
            setEmail(singleContacts.email);
        }
    }, []);

    const create = async () => {
        const dataToSend = {
            "name": name,
            "phone": phone,
            "email": email,
            "address": address,
        };

        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/Pepitox/contacts/${theId}`, {
                method: 'PUT',
                body: JSON.stringify(dataToSend),
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                navigate("/");
            } else {
                alert("Error al crear contacto");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error de conexión");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h3 className="mb-0">Formulario de Contacto</h3>
                        </div>
                        <div className="card-body">
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                create();
                            }}>
                                {/* Campo Nombre */}
                                <div className="mb-3">
                                    <label htmlFor="nombre" className="form-label">
                                        Nombre Completo *
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="nombre"
                                        placeholder="Ingrese su nombre"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Campo Dirección */}
                                <div className="mb-3">
                                    <label htmlFor="direccion" className="form-label">
                                        Dirección *
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="direccion"
                                        placeholder="Calle, número, ciudad"
                                        required
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>

                                {/* Campo Teléfono */}
                                <div className="mb-3">
                                    <label htmlFor="telefono" className="form-label">
                                        Teléfono *
                                    </label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="telefono"
                                        placeholder="Ej: +34 612 345 678"
                                        required
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>

                                {/* Campo Correo */}
                                <div className="mb-3">
                                    <label htmlFor="correo" className="form-label">
                                        Correo Electrónico *
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="correo"
                                        placeholder="nombre@ejemplo.com"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                {/* Botones */}
                                <div className="d-flex justify-content-between mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            setName("");
                                            setAddress("");
                                            setPhone("");
                                            setEmail("");
                                        }}
                                    >
                                        Limpiar Formulario
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        Enviar Datos
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};