import Product from "./Product.jsx";
import "./ProductTab.css"
export default function ProductTab(){
    return(
        <div className="prntDiv">
   
        <Product title ="Logitech MX Mater" idx={0}/>
        <Product title ="Apple Pencil (2nd Gen)" idx={1}/>
        <Product title = "Zebronics Zeb-transformer" idx={2}/>
        <Product title = "Petronics Toad 23" idx={3}/>
        </div>
    )
}