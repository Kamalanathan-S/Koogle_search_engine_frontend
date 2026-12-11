
import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function AppsMenu() {

  const [showApps, setShowApps] = useState(false)

  const appsMenuRef = useRef(null)

  const location = useLocation()
  const navigate = useNavigate()

  // Close the menu when clicking outside
  useEffect(() => {

    function handleClickOutside(event) {
      if (
        appsMenuRef.current &&
        !appsMenuRef.current.contains(event.target)
      ) {
        setShowApps(false)
      }
    }

    if (showApps) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }

  }, [showApps])

  const apps = [
    {
      name: 'Search',
      icon: 'search',
      path: '/'
    },
    {
      name: 'Search Console',
      icon: 'manage_search',
      path: '/search-console'
    },
    {
      name: 'News',
      icon: 'newspaper',
      path: '/news'
    }
  ]

  const availableApps = apps.filter((app) => {
    return app.path !== location.pathname
  })

  return (
    <div className="apps-wrapper" ref={appsMenuRef}>

      <button
        type="button"
        className="nav-icon"
        aria-label="Google apps"
        aria-expanded={showApps}
        onClick={() => setShowApps(!showApps)}
      >
        <span className="material-symbols-outlined">
          apps
        </span>
      </button>

      {showApps && (
        <div className="apps-menu">

          {availableApps.map((app) => (
            <button
              type="button"
              className="app-item"
              key={app.name}
              onClick={() => {
                navigate(app.path)
                setShowApps(false)
              }}
            >
              <span className="material-symbols-outlined">
                {app.icon}
              </span>

              <p>{app.name}</p>
            </button>
          ))}

        </div>
      )}

    </div>
  )
}

export default AppsMenu
