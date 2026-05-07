import { Workshop } from './components/Workshop'
import { ModelList } from './components/ModelList'
import { InfoPanel } from './components/InfoPanel'
import { DropZone } from './components/DropZone'
import { Toolbar } from './components/Toolbar'

export default function App() {
  return (
    <>
      <Workshop />
      <Toolbar />
      <ModelList />
      <InfoPanel />
      <DropZone />
    </>
  )
}
