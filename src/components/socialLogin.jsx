import { useContext } from "react";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";

const SocialLogin = () => {

    const navigate = useNavigate();
    const {signInWithGoogle} = useContext(AuthContext);

    const handleGoogleSignIn =() =>{
        signInWithGoogle()
        .then(result =>{
            console.log(result.user);
            navigate('/');
        })
        .catch(error =>{
            console.log('Error',error.message);
        })
    }

    return (
        <div>
            <h2 className='font-semibold mb-4'>Login with</h2>
            <div className="*:w-full space-y-2">
                <button onClick={handleGoogleSignIn} className="btn bg-base-100 border-gray-400 border-2 hover:border-blue-500 hover:text-blue-500">
                    <FaGoogle></FaGoogle> 
                    Login with Google
                </button>

                <button className="btn bg-base-100 border-gray-400 border-2 hover:border-blue-500 hover:text-blue-500">
                    <FaGithub></FaGithub>
                    Login with Github
                </button>
            </div>
        </div>
    );
};

export default SocialLogin;