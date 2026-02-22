import {Component} from 'react'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    showError: false,
    errorMsg: '',
    isLoading: false,
  }

  storeUserName = event => {
    this.setState({
      username: event.target.value,
    })
  }

  storePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  onChangeCheckbox = () => {
    this.setState(prev => ({
      showPassword: !prev.showPassword,
    }))
  }

  renderUserName = () => {
    const {username} = this.state
    return (
      <>
        <label className="input-label" htmlFor="username">
          USERNAME
        </label>
        <input
          onChange={this.storeUserName}
          value={username}
          placeholder="Enter Username"
          className="input-field"
          type="text"
          id="username"
        />
      </>
    )
  }

  renderPassword = () => {
    const {password, showPassword} = this.state

    return (
      <>
        <label className="input-label" htmlFor="password">
          PASSWORD
        </label>
        <input
          onChange={this.storePassword}
          value={password}
          placeholder="Enter password"
          className="input-field"
          type={showPassword ? 'text' : 'password'}
          id="password"
        />
      </>
    )
  }

  submitForm = async event => {
    event.preventDefault()
    this.setState({isLoading: true})
    const {username, password} = this.state

    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }

    this.setState({isLoading: false})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 1,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      errorMsg,
      showError: true,
    })
  }

  render() {
    const {showError, errorMsg, isLoading} = this.state
    return (
      <div className="bg-container">
        <div className="login-container">
          <div className="logo-image-container">
            <img
              className="image"
              alt="logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            />
          </div>
          <form onSubmit={this.submitForm} className="form-container">
            <div className="input-container">{this.renderUserName()}</div>
            <div className="input-container">{this.renderPassword()}</div>
            <div className="checkbox-container">
              <input
                onChange={this.onChangeCheckbox}
                className="checkbox"
                type="checkbox"
                id="checkbox"
              />
              <label className="checkbox-label" htmlFor="checkbox">
                Show Password
              </label>
            </div>
            <button className="login-button" type="submit">
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
            {showError && <p className="error-msg">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default Login
