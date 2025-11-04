import FindUs from "../FindUs";
import SocialLogin from "../socialLogin";
import swimming from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import playground from '../../assets/playground.png';
import bg from '../../assets/bg.png';


const RightNavbar = () => {
    return (
        <div>
            <SocialLogin></SocialLogin>
            <FindUs></FindUs>

            <section className="mt-8">
                <div className="bg-base-300 space-y-4 p-2 flex flex-col justify-center items-center">
                    <h2 className="pt-4 font-semibold">Q-Zone</h2>
                    <img src={swimming} alt="" />
                    <img src={classImg} alt="" />
                    <img src={playground} alt="" />
                </div>
                <img className="mt-4 w-full" src={bg} alt="" />
            </section>
        </div>
    );
};

export default RightNavbar;