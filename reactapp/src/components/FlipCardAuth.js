import React, { useRef } from 'react';
import styled from 'styled-components';

const FlipCardAuth = ({ onLogin, onRegister }) => {
  const toggleRef = useRef(null);

  const loginRef = useRef({ email: '', password: '' });
  const signupRef = useRef({ name: '', email: '', password: '' });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (onLogin) {
      onLogin({
        email: loginRef.current.email,
        password: loginRef.current.password,
      });
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (onRegister) {
      onRegister({
        name: signupRef.current.name,
        email: signupRef.current.email,
        password: signupRef.current.password,
      });
    }
    if (toggleRef.current) toggleRef.current.checked = false;
  };

  return (
    <StyledWrapper>
      <div className="auth-center">
        <div className="auth-card">
          <input
            type="checkbox"
            id="flip-toggle"
            className="toggle"
            ref={toggleRef}
          />
          <label htmlFor="flip-toggle" className="switch">
            <span className="slider" />
            <span className="card-side" />
          </label>

          <div className="flip-card__inner">
            <div className="flip-card__front">
              <div className="title">Log in</div>
              <form
                className="flip-card__form"
                onSubmit={handleLoginSubmit}
                autoComplete="on"
              >
                <input
                  className="flip-card__input"
                  name="email"
                  placeholder="Email"
                  type="email"
                  required
                  onChange={(e) => (loginRef.current.email = e.target.value)}
                />
                <input
                  className="flip-card__input"
                  name="password"
                  placeholder="Password"
                  type="password"
                  required
                  onChange={(e) => (loginRef.current.password = e.target.value)}
                />
                <button className="flip-card__btn btn--primary btn--md" type="submit">
                  Let's go!
                </button>
              </form>
            </div>
            <div className="flip-card__back">
              <div className="title sign-up-title">Sign up</div>
              <form
                className="flip-card__form"
                onSubmit={handleSignupSubmit}
                autoComplete="on"
              >
                <input
                  className="flip-card__input"
                  name="name"
                  placeholder="Name"
                  type="text"
                  required
                  onChange={(e) => (signupRef.current.name = e.target.value)}
                />
                <input
                  className="flip-card__input"
                  name="email"
                  placeholder="Email"
                  type="email"
                  required
                  onChange={(e) => (signupRef.current.email = e.target.value)}
                />
                <input
                  className="flip-card__input"
                  name="password"
                  placeholder="Password"
                  type="password"
                  required
                  onChange={(e) => (signupRef.current.password = e.target.value)}
                />
                <button className="flip-card__btn btn--success btn--md" type="submit">
                  Confirm!
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .auth-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    /* Keep footer visible without unnecessary scroll */
    min-height: calc(100vh - var(--navbar-h, 64px) - var(--footer-h, 64px));
    justify-content: center;
    padding: 24px 0;
    background: var(--ui-bg);
  }

  /* Outer bordered wrapper that includes toggle + flip card */
  .auth-card {
    background: var(--ui-surface-2); /* light gray */
    border: 2px solid var(--ui-text); /* strong dark border */
    border-radius: 10px;
    box-shadow: 6px 6px 0 var(--ui-text-secondary); /* offset shadow */
    padding: 24px 28px 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: fit-content;
  }

  .toggle {
    display: none;
  }

  .switch {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    width: 50px;
    height: 22px;
    margin-bottom: 36px;
    cursor: pointer;
  }

  .card-side::before {
    position: absolute;
    content: 'Log in';
    left: -70px;
    top: 0;
    width: 100px;
    text-decoration: underline;
    color: var(--ui-text);
    font-weight: 600;
  }

  .card-side::after {
    position: absolute;
    content: 'Sign up';
    left: 70px;
    top: 0;
    width: 100px;
    text-decoration: none;
    color: var(--ui-text);
    font-weight: 600;
  }

  .slider {
    box-sizing: border-box;
    border-radius: 5px;
    border: 2px solid var(--ui-text);
    box-shadow: 4px 4px var(--ui-text);
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--ui-surface);
    transition: 0.3s;
    width: 50px;
    height: 24px;
  }

  .slider:before {
    box-sizing: border-box;
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    border: 2px solid var(--ui-text);
    border-radius: 5px;
    left: -2px;
    bottom: 2px;
    background-color: var(--ui-surface);
    box-shadow: 0 3px 0 var(--ui-text);
    transition: 0.3s;
  }

  .toggle:checked + .switch .slider {
    background-color: var(--ui-primary);
  }

  .toggle:checked + .switch .slider:before {
    transform: translateX(30px);
  }

  .toggle:checked + .switch .card-side::before {
    text-decoration: none;
  }

  .toggle:checked + .switch .card-side::after {
    text-decoration: underline;
  }

  .flip-card__inner {
    width: 320px;
    max-width: 94vw;
    height: 400px; /* increased to ensure buttons fit within card */
    position: relative;
    background-color: transparent;
    perspective: 1000px;
    text-align: center;
    transition: transform 0.8s;
    transform-style: preserve-3d;
  }

  .toggle:checked ~ .flip-card__inner {
    transform: rotateY(180deg);
  }

  .flip-card__front,
  .flip-card__back {
    padding: 20px;
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: center;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: var(--ui-surface-2); /* match outer gray */
    gap: 20px;
    border-radius: 7px;
    border: none; /* no inner border */
    box-shadow: none; /* flat inside */
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .flip-card__back {
    transform: rotateY(180deg);
  }

  .flip-card__form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
    margin-top: 10px;
  }

  .title {
    margin: 10px 0 10px 0;
    font-size: 25px;
    font-weight: 900;
    text-align: center;
    color: var(--ui-text);
  }

  /* Normalize Sign up header spacing so content fits in fixed height */
  .sign-up-title {
    margin-top: 10px;
  }

  .flip-card__input {
    width: 250px;
    max-width: 90vw;
    height: 44px;
    border-radius: 5px;
    border: 2px solid var(--ui-text-secondary);
    background-color: var(--ui-surface);
    box-shadow: 6px 6px 0 var(--ui-text-secondary);
    font-size: 15px;
    font-weight: 600;
    color: var(--ui-text);
    padding: 5px 10px;
    outline: none;
    transition: border-color 0.22s;
  }

  .flip-card__input::placeholder {
    color: var(--ui-text-muted);
    opacity: 0.8;
  }

  .flip-card__input:focus {
    border: 2px solid var(--ui-primary);
  }

  .flip-card__btn:active {
    box-shadow: 2px 2px 0 var(--ui-text-secondary);
    transform: translate(3px, 3px);
  }

  .flip-card__btn {
    margin: 16px 0 6px 0;
    width: 130px;
    height: 44px;
    border-radius: 6px;
    border: 2px solid var(--ui-text);
    background-color: var(--ui-surface);
    box-shadow: 6px 6px 0 var(--ui-text-secondary);
    font-size: 17px;
    font-weight: 700;
    color: var(--ui-text);
    cursor: pointer;
    transition: background 0.18s;
  }

  .flip-card__btn:hover {
    background: var(--ui-primary-light);
  }
`;

export default FlipCardAuth;
