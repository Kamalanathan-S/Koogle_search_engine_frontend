import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
function AppsMenu() {

  const [showApps, setShowApps] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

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
    <div className="apps-wrapper">

      <button
        className="nav-icon"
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