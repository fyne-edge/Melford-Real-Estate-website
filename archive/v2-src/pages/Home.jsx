import Hero from '../sections/Hero'
import Featured from '../sections/Featured'
import Collections from '../sections/Collections'
import OffPlan from '../sections/OffPlan'
import Communities from '../sections/Communities'
import Costs from '../sections/Costs'
import Questions from '../sections/Questions'
import Sell from '../sections/Sell'

export default function Home() {
  return (
    <>
      <title>Melford Real Estate | Homes to buy and rent in Dubai</title>
      <Hero />
      <div className="sheet">
        <Featured />
        <Collections />
        <OffPlan />
        <Communities />
        <Costs />
        <Questions />
        <Sell />
      </div>
    </>
  )
}
