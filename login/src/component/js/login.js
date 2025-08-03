import React from 'react';
import '../css/login.css';
import img from '../../assets/log.svg';
import img1 from '../../assets/register.svg';
import { MdLock, MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaPhoneFlip } from "react-icons/fa6";

function Login() {
  const showSignUp = () => {
    document.querySelector(".container1").classList.add("sign-up-mode1");
    setTimeout(() => {
      document.getElementById("sign-in-id").classList.add("d-none");
      document.getElementById("sign-up-id").classList.remove("d-none");
      document.getElementById("sign-up-id").classList.add("d-flex");
    }, 1000);
  };

  const removeSignUp = () => {
    document.querySelector(".container1").classList.remove("sign-up-mode1");
    setTimeout(() => {
      document.getElementById("sign-up-id").classList.add("d-none");
      document.getElementById("sign-in-id").classList.remove("d-none");
      document.getElementById("sign-in-id").classList.add("d-flex");
    }, 1000);
  };

  return (
    <div className='body1 body2'>
      <div className="container1">
        <div className="forms-container1">
          <div className="signin-signup1">
            {/* -------- Sign-in -------- */}
            <form id="sign-in-id" className="sign-in-form1" method="post">
              <h2 className="title1">Sign in</h2>
              <div className="input-field1">
                <MdEmail className="fs-3 ms-3 mt-2" />
                <input type="email" name="email" placeholder="Email" required />
              </div>
              <div className="input-field1">
                <MdLock className="fs-3 ms-3 mt-2" />
                <input type="password" name="password" placeholder="Password" required />
              </div>
              <input type="submit" value="Login" className="btn1 solid" />
              <a href="#" className="title-1">Forgot Password?</a>
            </form>

            {/* -------- Sign-up -------- */}
            <form id="sign-up-id" className="sign-up-form1 d-none" method="post">
              <h2 className="title1 text-center">Sign up</h2>

              <div className="input-field1">
                <FaUser className="fs-3 ms-3 mt-2" />
                <input type="text" name="userName" placeholder="User Name" required />
              </div>

              <div className="input-field1">
                <MdEmail className="fs-3 ms-3 mt-2" />
                <input type="email" name="email" placeholder="Email" required />
              </div>

              <div className="input-field1">
                <FaPhoneFlip className="fs-3 ms-3 mt-2" />
                <input type="text" name="contactNumber" placeholder="Phone" required />
              </div>

              <div className="input-field1">
                <MdLock className="fs-3 ms-3 mt-2" />
                <input type="password" name="password" placeholder="Password" required />
              </div>

              <div className="input-field1">
                <MdLock className="fs-3 ms-3 mt-2" />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" required />
              </div>

              <button type="submit" className="btn1">Sign up</button>
            </form>
          </div>
        </div>

        {/* -------- Panels -------- */}
        <div className="panels-container1 overflow-hidden">
          <div className="panel1 left-panel1">
            <div className="content1">
              <h3 className='text-light'>New here?</h3>
              <p className='text-light'>If you are a new user, sign up first.</p>
              <button className="btn1 transparent1" onClick={showSignUp}>Sign up</button>
            </div>
            <img src={img} className="image1" alt="Log in" />
          </div>

          <div className="panel1 right-panel1">
            <div className="content1">
              <h3 className='text-light'>Already a user?</h3>
              <p className='text-light'>Login here and get started.</p>
              <button className="btn1 transparent1" onClick={removeSignUp}>Sign in</button>
            </div>
            <img src={img1} className="image1" alt="Register" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
