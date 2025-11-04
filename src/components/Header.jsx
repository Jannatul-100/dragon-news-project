import moment from 'moment';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <div>
            <div className='flex flex-col justify-center items-center mt-12 mb-8'>
                <img src={logo} alt='' />
                <p className='text-gray-400 my-3'>Journalism Without Fear or Favour</p>
                <p>
                    {
                        moment().format('dddd, MMMM Do YYYY')
                    }
                </p>
            </div>
        </div>
    );
};

export default Header;