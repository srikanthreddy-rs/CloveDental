import { FaRupeeSign } from "react-icons/fa";
import './index.css';

const DentalRoot = () => {
    return (
        <div className="dental-root-container">
            <h1 className='dental-root-title'>Types Of Root Canal Treatments</h1>
            <p className="dental-root-description">
                In a root canal, the dentists remove infected pulp, clean the tooth, and fill it with a special material.
            </p>

            <div className='dental-root-cards-container'>
                <div className='dental-root-card'>
                    <img className="dental-root-card-image" src='https://i.postimg.cc/BjMD3kxY/image-453.png' alt='Root Canal Treatments' />
                    <div className='dental-root-card-content'>
                        <h2 className="dental-root-card-title">Root Canal Treatments</h2>
                        <p className="dental-root-card-description">Ideal for infected or damaged tooth</p>
                        <p className="dental-root-card-subtitle">Types of RCT</p>
                        <ul className="dental-root-card-list">
                            <li>Root Canal Treatment</li>
                            <li>Split RCT</li>
                            <li>Split RCT with rubber dam</li>
                            <li>Split RCT with laser</li>
                        </ul>
                        <p className="dental-root-card-price-label">Starting Price</p>
                        <p className="dental-root-card-price"><FaRupeeSign /> 19,999</p>
                        <button type="button" className='dental-root-card-button'>Get Free Consultation</button>
                    </div>
                </div>

                <div className='dental-root-card'>
                    <img className="dental-root-card-image" src='https://i.postimg.cc/Bt0xxTQp/image-453-(1).png' alt='Re-Root Canal Treatment' />
                    <div className='dental-root-card-content'>
                        <h2 className="dental-root-card-title">Re-Root Canal Treatment</h2>
                        <p className="dental-root-card-description">
                            Ideal for issues that persist or recur after an initial root canal treatment
                        </p>
                        <p className="dental-root-card-subtitle">Types of RCT</p>
                        <ul className="dental-root-card-list">
                            <li>Re-RCT with rubber dam</li>
                            <li>Re-RCT with laser specialist</li>
                            <li>Re-RCT with retrieval of old RCT filling</li>
                        </ul>
                        <p className="dental-root-card-price-label">Starting Price</p>
                        <p className="dental-root-card-price"><FaRupeeSign /> 19,999</p>
                        <button type="button" className='dental-root-card-button'>Get Free Consultation</button>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default DentalRoot;
