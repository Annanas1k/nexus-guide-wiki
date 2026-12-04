import { MainLayout } from "./components/Layout/MainLayout"
import { HomePage } from "./pages/HomePage/HomePage"
import { Routes, Route } from "react-router"
import {ChampionPage} from './pages/ChampionPages/ChampionPage'
import { ChampionDetails } from "./pages/ChampionPages/ChampionDetails"
import {Test} from './pages/test/Test'


import "./App.css"
import { NotFound } from "./pages/NotFound/NotFound"
import { ItemsPage } from "./pages/ItemsPage/ItemsPage"
import { RunesPage } from "./pages/RunesPage/RunesPage"
import { RunePathPage } from "./pages/RunesPage/RunesPathPage"
function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route path="/items"  >
          <Route index  element={<ItemsPage />}/>
          <Route path=":section"  element={<ItemsPage />}/>
        </Route>

        <Route path="/champions">
          <Route index element={<ChampionPage />}/>
          <Route path=":championId"  element={<ChampionDetails />}/>
        </Route>

        <Route path="/runes">
          <Route index element={<RunesPage />} />
          <Route path=":pathId" element={<RunePathPage />} />
          <Route path=":pathId/:runeName" element={<RunePathPage />} />
        </Route>

        <Route path="/test" element={<Test />} />

        <Route path="*"  element={<NotFound />}/>
      </Route>

    </Routes>
    </>
  )
}

export default App
