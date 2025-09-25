
import {categoryInfo} from "./CatagoryFullinfo"

import classes from "./catagory.module.css"
import CatagoryCard from './CatagoryCard';
function Catagory() {
  return (
    <div>
      <section className={classes.Catagory_container}>
        {
        categoryInfo.map((infos)=>


           < CatagoryCard key={infos.name} data = {infos}/>
        )
        }
        </section>
        {/* {console.log(categoryInfo)} */}
    </div>
  );
}

export default Catagory
