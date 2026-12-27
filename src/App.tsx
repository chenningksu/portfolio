import { site } from './content'
import './App.css'

function App() {
  return (
    <main className="app">
      <h1 className="app__heading">{site.heading}</h1>
      {site.notice && <p className="app__notice">{site.notice}</p>}
    </main>
  )
}

export default App
