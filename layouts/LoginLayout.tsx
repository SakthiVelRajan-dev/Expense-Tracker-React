'use client';

import LoginForm from '@/Forms/loginForm';

const LoginLayout = () => {

    return (
        <div className='w-full h-full p-5 md:p-3 sm:p-2 bg-black flex justify-center items-center '>
            <div className="card lg:card-side bg-base-100 shadow-sm ">
                <figure>
                    <img
                    src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
                    alt="Album" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Login</h2>
                    <div className='w-full h-full'>
                        <LoginForm />
                    </div>
                </div>
            </div>

        </div>
    )
};

export default LoginLayout;