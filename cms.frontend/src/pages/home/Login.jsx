import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState('');

    const [password, setPassword] =
        useState('');

    const handleLogin = async () => {

        const formData = new FormData();

        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(
            'https://localhost:7072/Account/Login',
            {
                method: 'POST',
                body: formData,
                credentials: 'include'
            }
        );

        if (response.ok) {

            localStorage.setItem(
                'username',
                username
            );

            alert('Đăng nhập thành công');

            navigate('/');
        }
        else {

            alert(
                'Sai tài khoản hoặc mật khẩu'
            );
        }
    };

    return (
        <>
            <Header />

            <div className="container my-5">

                <div className="row justify-content-center">

                    <div className="col-md-4">

                        <div className="card p-4">

                            <h3 className="mb-4">
                                Đăng Nhập
                            </h3>

                            <input
                                className="form-control mb-3"
                                placeholder="Tên đăng nhập"
                                value={username}
                                onChange={(e) =>
                                    setUsername(
                                        e.target.value
                                    )
                                }
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Mật khẩu"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                className="btn btn-dark"
                                onClick={handleLogin}
                            >
                                Đăng nhập
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Login;