
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

function AccountMenu() {
  const [selectedOption, setSelectedOption] = useState('')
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

  function openSavedArticles() {
    setShowAccount(false)
    setSelectedOption('')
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
            <p>Not signed in</p>
          </div>

          <div className="account-options">

            <div
              className="account-option"
              onClick={() => setSelectedOption('Manage your account')}
            >
              <span className="material-symbols-outlined">person</span>
              <p>Manage your account</p>
            </div>

            {/* Saved Articles */}
            <div
              className="account-option"
              onClick={openSavedArticles}
            >
              <span className="material-symbols-outlined">bookmark</span>
              <p>Saved Articles</p>
            </div>

            <div
              className="account-option"
              onClick={() => setSelectedOption('Add another account')}
            >
              <span className="material-symbols-outlined">person_add</span>
              <p>Add another account</p>
            </div>

            <div
              className="account-option"
              onClick={() => setSelectedOption('Account settings')}
            >
              <span className="material-symbols-outlined">settings</span>
              <p>Account settings</p>
            </div>

            <div
              className="account-option"
              onClick={() => setSelectedOption('Privacy and security')}
            >
              <span className="material-symbols-outlined">shield</span>
              <p>Privacy and security</p>
            </div>

          </div>

          <div className="account-footer">
            <p>KOOGLE Account Management</p>
          </div>

          {selectedOption !== '' && (
            <div className="account-message">
              <h3>{selectedOption}</h3>
              <p>
                This feature will be connected to your KOOGLE account later.
              </p>
              <button onClick={() => setSelectedOption('')}>
                Back
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  )
}

export default AccountMenu
