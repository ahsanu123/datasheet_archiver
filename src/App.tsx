import { Route, Router, Switch } from 'wouter'
import { ComponentPage, ComponentRawView, HomePage } from './components/index.ts'

// Vite's `base` (see vite.config.ts) is the app's deploy path; strip the
// trailing slash since wouter expects a bare prefix like "/datasheet_archiver".
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

function App() {
  return (
    <Router base={base}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/component/:id/:chapter/raw" component={ComponentRawView} />
        <Route path="/component/:id/raw" component={ComponentRawView} />
        <Route path="/component/:id" component={ComponentPage} />
        <Route path="/component/:id/:chapter" component={ComponentPage} />
        <Route>
          <p>Page not found.</p>
        </Route>
      </Switch>
    </Router>
  )
}

export default App
