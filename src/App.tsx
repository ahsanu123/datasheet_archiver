import { Route, Router, Switch } from 'wouter'
import { ComponentPage, ComponentRawView, HomePage } from './components/index.ts'
import { getDeployBasePath } from './util/url/index.ts'

const base = getDeployBasePath()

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
