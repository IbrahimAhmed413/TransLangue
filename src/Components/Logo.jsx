import "../Styles/Header.css"
const Logo = () =>{
    return(
         <div className="logo">
          <div className="logo-icon">
            <span className="logo-text">TL</span>
            <div className="logo-waves">
              <div className="wave"></div>
              <div className="wave"></div>
              <div className="wave"></div>
            </div>
          </div>
          <div className="logo-content">
            <h1>TransLangue</h1>
            <p className="logo-subtitle">Linguistic Forum</p>
          </div>
        </div>
    )
}
export default Logo;