import './index.css';

const Smiles = () => {
  return (
    <>
    <div className="smiles-section"> 
      <h1 className="smiles-title">Real Smiles, Real Transformations</h1>
      <p className="smiles-description">See the life-changing results our dental implant patients enjoy</p>
      <div className="smiles-gallery">
        <div className="smile-card">
            <img className="smile-image" src='https://i.postimg.cc/yYzJVhQw/Rectangle-68.png' alt='Rectangle-68'/>
        </div>
        <div className="smile-card">
            <img className="smile-image" src='https://i.postimg.cc/fb0ZtpkH/Rectangle-68-(1).png' alt='Rectangle-68-(1)'/>
        </div>
        <div className="smile-card">
            <img className="smile-image" src='https://i.postimg.cc/DZd91ThG/Frame-52366.png' alt='Frame-52366'/>
        </div>
        <div className="smile-card">
            <img className="smile-image" src='https://i.postimg.cc/qR0YJ5KQ/a-dental-clinic-setup.png' alt='a-dental-clinic-setup'/>
        </div>
      </div> 
    </div>
    </>
  );      
};
export default Smiles;
