import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

function AccountMenu() {
  const [showAccount, setShowAccount] = useState(false)

  const accountRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setShowAccount(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  function openAccount(section = 'overview') {
    setShowAccount(false)
    navigate(`/account?section=${section}`)
  }

  function openSavedArticles() {
    setShowAccount(false)
    navigate('/saved-articles')
  }

  return (
    <div className="account-wrapper" ref={accountRef}>

      <button
        className="profile-button"
        onClick={() => setShowAccount(!showAccount)}
      >
        K
      </button>

      {showAccount && (
        <div className="account-menu">

          <div className="account-info">
            <div className="account-avatar">K</div>
            <h3>KOOGLE Account</h3>
            <p>Manage your KOOGLE experience</p>
          </div>

          <div className="account-options">

            <div
              className="account-option"
              onClick={() => openAccount('overview')}
            >
              <span className="material-symbols-outlined">person</span>
              <p>Manage your account</p>
            </div>

            <div
              className="account-option"
              onClick={openSavedArticles}
            >
              <span className="material-symbols-outlined">bookmark</span>
              <p>Saved Articles</p>
            </div>

            <div
              className="account-option"
              onClick={() => openAccount('personal')}
            >
              <span className="material-symbols-outlined">person_add</span>
              <p>Personal information</p>
            </div>

            <div
              className="account-option"
              onClick={() => openAccount('settings')}
            >
              <span className="material-symbols-outlined">settings</span>
              <p>Account settings</p>
            </div>

            <div
              className="account-option"
              onClick={() => openAccount('privacy')}
            >
              <span className="material-symbols-outlined">shield</span>
              <p>Privacy and security</p>
            </div>

          </div>

          <div className="account-footer">
            <p>KOOGLE Account Management</p>
          </div>

        </div>
      )}

    </div>
  )
}

export default AccountMenu