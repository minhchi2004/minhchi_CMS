import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

function Register() {

    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async () => {

        const formData = new FormData();

        formData.append('fullName', fullName);
        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(
            'https://localhost:7072/Account/Register',
            {
                method: 'POST',
                body: formData
            }
        );

        const result = await response.text();

        alert(result);
    };

    return (
        <>
            <Header />

            <div className="container my-5">
                <div className="row justify-content-center">

                    <div className="col-md-5">

                        <div className="card p-4">

                            <h3 className="mb-4">
                                Đăng Ký
                            </h3>

                            <input
                                className="form-control mb-3"
                                placeholder="Họ tên"
                                value={fullName}
                                onChange={(e) =>
                                    setFullName(e.target.value)
                                }
                            />

                            <input
                                className="form-control mb-3"
                                placeholder="Tên đăng nhập"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Mật khẩu"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />

                            <button
                                className="btn btn-success"
                                onClick={handleRegister}
                            >
                                Đăng ký
                            </button>

                        </div>

                    </div>

                </div>
            </div>

            <Footer />
        </>
    );
}

export default Register;