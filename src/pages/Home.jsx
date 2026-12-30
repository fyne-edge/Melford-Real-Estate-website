import Hero from '../sections/Hero'
import OffPlan from '../sections/OffPlan'
import Planner from '../sections/Planner'
import Remote from '../sections/Remote'
import Collections from '../sections/Collections'
import Featured from '../sections/Featured'
import Communities from '../sections/Communities'
import Leadership from '../sections/Leadership'
import Questions from '../sections/Questions'
import Sell from '../sections/Sell'

export default function Home() {
  return (
    <>
      <title>Melford Real Estate | Off-plan homes in Dubai</title>
      <Hero />
      <div className="sheet">
        <OffPlan />
        <Planner />
        <Remote />
        <Collections />
        <Featured />
        <Communities />
        <Leadership />
        <Questions />
        <Sell />
      </div>
    </>
  )
}
